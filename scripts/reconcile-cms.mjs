// Offline planning only. Reads the reviewed catalogue and an operator-supplied
// D1 export. Produces a guarded SQL file for a separately approved application.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';
import { isCataloguePhoto, validateProperty } from '../cms/model.mjs';

const fields = ['id','slug','draft_json','published_json','state','version','created_at','updated_at','published_at'];
const sqlString = value => "'" + value.replaceAll("'", "''") + "'";
const hash = value => createHash('sha256').update(value).digest('hex');
const ordered = value => value && typeof value === 'object'
  ? Array.isArray(value) ? value.map(ordered) : Object.fromEntries(Object.keys(value).sort().map(key => [key,ordered(value[key])]))
  : value;
const same = (left,right) => JSON.stringify(ordered(left)) === JSON.stringify(ordered(right));

export function candidateCatalogue() {
  const context = { window: {} };
  const source = readFileSync(new URL('../data.js',import.meta.url),'utf8');
  runInNewContext(source,context,{timeout:1000});
  const { properties, images, photoThumbnails } = JSON.parse(JSON.stringify(context.window.OAKTOWN_DATA));
  const media = [];
  const records = properties.map((record,catalogueOrder) => {
    const urls = images[record.imageKey];
    if (!Array.isArray(urls)) throw new Error(`Missing gallery for ${record.slug}`);
    urls.forEach((url,index) => {
      if (!isCataloguePhoto(url,record.slug)) return;
      const sha256 = hash(readFileSync(new URL('..'+url,import.meta.url)));
      const thumbnailUrl = photoThumbnails?.[url];
      const entry = {slug:record.slug,position:index+1,url,sha256};
      if (thumbnailUrl) {
        if (!isCataloguePhoto(thumbnailUrl,record.slug)) throw new Error(`Invalid thumbnail for ${url}`);
        entry.thumbnail = {url:thumbnailUrl,sha256:hash(readFileSync(new URL('..'+thumbnailUrl,import.meta.url)))};
      }
      media.push(entry);
    });
    return validateProperty({
      ...record,catalogueOrder,availability:record.availability || 'unknown',
      photoPending:urls.length===0,photos:urls.map(url => ({url,alt:''})),
    },true);
  });
  if (new Set(records.map(record => record.slug)).size!==records.length) throw new Error('The catalogue contains duplicate slugs.');
  return {records,media,catalogueSha256:hash(source)};
}

function readSnapshot(rows) {
  if (!Array.isArray(rows)) throw new Error('Expected a JSON array from SELECT * FROM properties ORDER BY slug.');
  const seen = new Set(), ids = new Set();
  return rows.map(row => {
    if (!row || fields.some(key => !Object.hasOwn(row,key)) ||
        ['id','slug','draft_json','created_at','updated_at'].some(key => typeof row[key]!=='string') ||
        ['published_json','published_at'].some(key => row[key]!==null && typeof row[key]!=='string') ||
        !['draft','published','archived'].includes(row.state) ||
        !Number.isSafeInteger(row.version) || row.version<1 || seen.has(row.slug) || ids.has(row.id)) {
      throw new Error('The export contains an invalid or duplicate property row.');
    }
    if (!JSON.parse(row.draft_json) || (row.state==='published' && !JSON.parse(row.published_json))) throw new Error('The export contains an invalid snapshot.');
    seen.add(row.slug);
    ids.add(row.id);
    return Object.fromEntries(fields.map(key=>[key,row[key]]));
  }).sort((a,b)=>a.slug.localeCompare(b.slug));
}

export function planReconciliation(exported, approvals={}, now=new Date().toISOString()) {
  const snapshot = readSnapshot(exported);
  const {records,media,catalogueSha256} = candidateCatalogue();
  const bySlug = new Map(snapshot.map(row=>[row.slug,row]));
  const candidateSlugs = new Set(records.map(record=>record.slug));
  const changes = [], blockers = [], targets = [];
  for (const property of records) {
    const old = bySlug.get(property.slug);
    const json = JSON.stringify(property);
    if (!old) {
      const id = property.slug;
      if(snapshot.some(row=>row.id===id)) {
        blockers.push({slug:property.slug,reason:'The new listing ID is already in use.'});
        continue;
      }
      targets.push({id,slug:property.slug,draft_json:json,published_json:json,state:'published',version:1,created_at:now,updated_at:now,published_at:now});
      changes.push({slug:property.slug,action:'insert',photos:property.photos.length});
      continue;
    }
    const prior = JSON.parse(old.published_json);
    if(old.state==='published' && same(prior,property)) {
      changes.push({slug:property.slug,action:'retain',photos:property.photos.length});
      continue;
    }
    const fingerprint = hash(JSON.stringify(old));
    const privateDraft = old.state!=='published' || !same(JSON.parse(old.draft_json),prior);
    const detail = {
      slug:property.slug,state:old.state,version:old.version,fingerprint,privateDraft,
      changedFields:[...new Set([...Object.keys(prior||{}),...Object.keys(property)])].filter(key=>!same(prior?.[key],property[key])).sort(),
      photos:property.photos.length,
    };
    if(approvals[property.slug]!==fingerprint) {
      blockers.push({...detail,reason:'Review the existing row against the candidate and approve this exact fingerprint.'});
      continue;
    }
    targets.push({...old,draft_json:privateDraft?old.draft_json:json,published_json:json,state:'published',version:old.version+1,updated_at:now,published_at:now});
    changes.push({...detail,action:privateDraft?'replace public snapshot and retain private draft':'replace reviewed snapshot'});
  }
  const extras = snapshot.filter(row=>!candidateSlugs.has(row.slug)).map(({id,slug,state,version})=>({id,slug,state,version}));
  for (const item of extras) {
    if(item.state==='published') blockers.push({slug:item.slug,reason:'This additional CMS listing is published. Reconcile it separately before switching sources.'});
  }
  return {catalogueSha256,media,changes,extras,blockers,expectedWrites:targets.length,candidate:records,snapshot,targets};
}

export function reconciliationSQL(plan) {
  if(plan.blockers.length) throw new Error('Resolve all conflicts before generating SQL.');
  if(!plan.targets.length) return '';
  const field = index => `json_extract(value, '$[${index}]')`;
  const expressions = fields.map((key,index) =>
    (key==='draft_json' ? `coalesce(${field(index)}, ${field(fields.indexOf('published_json'))})` : field(index)) + ` AS ${key}`);
  const table = rows => {
    const packed = rows.map(row=>fields.map(key=>key==='draft_json' && row.draft_json===row.published_json ? null : row[key]));
    return `SELECT ${expressions.join(', ')} FROM json_each(${sqlString(JSON.stringify(packed))})`;
  };
  const columns = fields.join(', ');
  // This is one statement. A changed snapshot makes every write a no-op.
  const sql = `-- Apply only after export review and separate production authorization.
WITH expected AS (${table(plan.snapshot)}),
candidate AS (${table(plan.targets)}),
unchanged AS MATERIALIZED (
  SELECT NOT EXISTS (SELECT ${columns} FROM properties EXCEPT SELECT ${columns} FROM expected)
     AND NOT EXISTS (SELECT ${columns} FROM expected EXCEPT SELECT ${columns} FROM properties) AS ok
)
INSERT INTO properties (${columns})
SELECT ${columns} FROM candidate WHERE (SELECT ok FROM unchanged)
ON CONFLICT(slug) DO UPDATE SET
  draft_json=excluded.draft_json, published_json=excluded.published_json, state=excluded.state,
  version=excluded.version, updated_at=excluded.updated_at, published_at=excluded.published_at
RETURNING slug,version;
`;
  if(Buffer.byteLength(sql)>100000) throw new Error('The guarded statement exceeds D1’s 100 KB SQL length limit. Rehearse a bound-parameter application before proceeding.');
  return sql;
}

if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const [, , exportPath, outputPath, approvalsPath] = process.argv;
  if (!exportPath || !outputPath) throw new Error('Usage: node scripts/reconcile-cms.mjs <rows.json> <private-output-dir> [approvals.json]');
  const sqlPath = resolve(outputPath,'reconcile.sql');
  mkdirSync(outputPath,{recursive:true,mode:0o700});
  rmSync(sqlPath,{force:true});
  const plan = planReconciliation(JSON.parse(readFileSync(exportPath,'utf8')),approvalsPath?JSON.parse(readFileSync(approvalsPath,'utf8')):{});
  const {candidate,snapshot,targets,...report} = plan;
  writeFileSync(resolve(outputPath,'candidate.json'),JSON.stringify(candidate,null,2)+'\n',{mode:0o600});
  writeFileSync(resolve(outputPath,'plan.json'),JSON.stringify(report,null,2)+'\n',{mode:0o600});
  if(!plan.blockers.length && plan.expectedWrites) writeFileSync(sqlPath,reconciliationSQL(plan),{mode:0o600});
  console.log(`${plan.changes.length} planned or retained, ${plan.blockers.length} blocked. Review ${resolve(outputPath,'plan.json')}.`);
  if(plan.blockers.length) process.exitCode = 2;
}
