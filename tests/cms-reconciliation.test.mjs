import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { planReconciliation, reconciliationSQL, candidateCatalogue } from '../scripts/reconcile-cms.mjs';
import { validateProperty } from '../cms/model.mjs';
import { example, harness } from './cms-harness.mjs';

const rows = db => db.prepare('SELECT * FROM properties ORDER BY slug').all();
const approvalMap = plan => Object.fromEntries(plan.blockers.filter(item=>item.fingerprint).map(item=>[item.slug,item.fingerprint]));

test('reconcile six exact listings with private drafts and an atomic stale-export guard', async () => {
  const h=await harness({seed:true});
  const db=h.env.DB.sqlite;
  try {
    const legacy=rows(db);
    const s=legacy.find(r=>r.slug==='4005-smallboat-ct');
    const privateDraft=JSON.stringify({...JSON.parse(s.draft_json),summary:'Unpublished staff wording'});
    db.prepare('UPDATE properties SET draft_json=?,version=2 WHERE id=?').run(privateDraft,s.id);
    const extra=JSON.stringify(example());
    db.prepare("INSERT INTO properties VALUES ('unrelated','test-home',?,NULL,'archived',4,?,?,NULL)")
      .run(extra,s.created_at,s.updated_at);

    const initial=rows(db);
    const pending=planReconciliation(initial);
    assert.equal(pending.blockers.length,4);
    assert.equal(pending.changes.filter(c=>c.action==='insert').length,2);
    assert.equal(pending.blockers.find(c=>c.slug===s.slug).privateDraft,true);
    assert.throws(()=>reconciliationSQL(pending),/conflicts/);
    const approved=approvalMap(pending);
    const plan=planReconciliation(initial,approved);
    assert.deepEqual(plan.blockers,[]);
    const sql=reconciliationSQL(plan);
    // A concurrent edit to an unrelated archived row also invalidates the reviewed export.
    db.prepare("UPDATE properties SET version=5 WHERE id='unrelated'").run();
    assert.deepEqual(db.prepare(sql).all(),[]);
    assert.equal(rows(db).length,initial.length);
    assert.equal(db.prepare('SELECT version FROM properties WHERE id=?').get(s.id).version,2);
    db.prepare("UPDATE properties SET version=4 WHERE id='unrelated'").run();

    assert.equal(db.prepare(sql).all().length,6);
    assert.deepEqual(db.prepare(sql).all(),[],'a repeated apply must do nothing');
    assert.equal(planReconciliation(rows(db)).expectedWrites,0);
    assert.equal(db.prepare('SELECT draft_json FROM properties WHERE id=?').get(s.id).draft_json,privateDraft);
    assert.deepEqual(db.prepare("SELECT * FROM properties WHERE id='unrelated'").get(),initial.find(row=>row.id==='unrelated'));
    for (const old of legacy) assert.equal(db.prepare('SELECT id FROM properties WHERE slug=?').get(old.slug).id,old.id);

    const published=await (await h.app.fetch(new Request('https://site.example/api/properties'),h.env)).json();
    const catalogue=candidateCatalogue();
    assert.deepEqual(published,{mode:'database',properties:catalogue.records});
    assert.equal(catalogue.media.length,103);
    assert.equal(new Set(catalogue.media.map(photo=>photo.thumbnail?.url)).size,103);
    assert.deepEqual(published.properties.map(record=>record.photos.length),[19,17,9,15,8,35]);
    assert.ok(!JSON.stringify(published).includes('Unpublished staff wording'));
    h.env.PUBLIC_CATALOGUE_SOURCE='file';
    assert.deepEqual(await (await h.app.fetch(new Request('https://site.example/api/properties'),h.env)).json(),{mode:'file'});

    db.prepare("UPDATE properties SET state='published',published_json=draft_json WHERE id='unrelated'").run();
    const extraPublished=planReconciliation(rows(db));
    assert.ok(extraPublished.blockers.some(r=>r.slug==='test-home'));
    assert.throws(()=>reconciliationSQL(extraPublished),/conflicts/);
  } finally {h.close();}
});

test('validate inquiry-only terms and map repository photos to their owning listing', async () => {
  const h=await harness();
  const catalogue=candidateCatalogue();
  const sloemer=catalogue.records.find(p=>p.slug==='208-sloemer-ave');
  const troutwood=catalogue.records.find(p=>p.slug==='8008-troutwood-ct');
  try {
    assert.equal(sloemer.squareFootage,1400);
    assert.equal(sloemer.rent,null);
    assert.ok(troutwood.contactOnly && troutwood.hideRent);
    assert.equal(troutwood.photoPending,undefined);
    assert.equal(troutwood.photos.length,35);
    assert.equal(troutwood.bedrooms,null);
    assert.throws(()=>validateProperty({...sloemer,photos:[],photoPending:false},true),/Photos pending/);
    assert.throws(()=>validateProperty({...sloemer,rent:0},true),/positive monthly rent/);
    const colonial=catalogue.records[0];
    const local=colonial.photos[0];
    for(const url of ['/assets/properties/4005-smallboat-ct/01.jpg',
      '/assets/properties/115-colonial-drive/%2e%2e/01.jpg','/assets/oaktown-rentals-logo.jpg']) {
      assert.throws(()=>validateProperty({...colonial,photos:[{...local,url}]},true),/Upload a JPG/);
    }
    const create=property=>h.app.fetch(new Request('https://site.example/api/admin/properties',{
      method:'POST',headers:{'X-Test-Admin':'editor@example.com',Origin:'https://site.example','Content-Type':'application/json'},body:JSON.stringify(property),
    }),h.env);
    assert.equal((await create({...colonial,photos:[{...local,url:'/assets/properties/115-colonial-drive/nonexistent.jpg'}]})).status,400);
    assert.equal((await create({...colonial,photos:[local]})).status,201);
    const altMedia={...colonial,photos:[{url:'/media/abc',alt:''}]};
    assert.throws(()=>validateProperty(altMedia,true),/Describe each uploaded/);
    // Validate current deployed asset names rather than legacy held paths.
    for(const file of catalogue.media) readFileSync(new URL('..'+file.url,import.meta.url));
  } finally {h.close();}
});
