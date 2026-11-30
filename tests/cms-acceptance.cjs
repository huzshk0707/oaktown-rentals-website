const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { chromium } = require('playwright');

const evidence = resolve(process.env.OAKTOWN_CMS_EVIDENCE || '/tmp/oaktown-cms-acceptance');
const panel = (page, name) => page.locator(`[data-editor-tab="${name}"]`).click();
const notice = (page, value) => page.locator('#notice').filter({hasText:value}).waitFor();
const capture = (page, name) => page.screenshot({path:join(evidence,name+'.jpg'),type:'jpeg',quality:86});
const checksum = bytes => createHash('sha256').update(bytes).digest('hex');

async function publish(page) {
  await page.locator('#publish').click();
  await page.locator('#confirm-publish').click();
  await notice(page,'Listing published');
}

async function catalogueParity(browser, stage, file, records, media) {
  const publicData = await (await fetch(stage.base+'/api/properties')).json();
  assert.deepEqual(publicData,{mode:'database',properties:records});
  assert.deepEqual(await (await fetch(file.base+'/api/properties')).json(),{mode:'file'});
  const thumbnails = new Map();
  for (const photo of media) {
    assert.ok(photo.thumbnail,photo.url+' has a catalogue thumbnail');
    thumbnails.set(photo.url,photo.thumbnail.url);
    for (const asset of [photo,photo.thumbnail]) {
      const response = await fetch(stage.base+asset.url);
      assert.equal(response.status,200);
      assert.equal(checksum(Buffer.from(await response.arrayBuffer())),asset.sha256,asset.url);
    }
  }
  const thumbCount = records.reduce((sum,row)=>sum+row.photos.length,0);
  assert.equal(thumbCount,103);
  assert.equal(new Set(thumbnails.values()).size,thumbCount);
  const layouts = [['en',1440],['es',1440],['en',390],['es',390]];
  for (const [language,width] of layouts) {
    const context = await browser.newContext({viewport:{width,height:900},hasTouch:width<500,reducedMotion:'reduce'});
    try {
      await context.addInitScript(lang=>localStorage.setItem('oaktown-language',lang),language);
      const baseline=await context.newPage();
      const candidate=await context.newPage();
      for(const [page,base] of [[baseline,file.base],[candidate,stage.base]]) {
        await page.goto(base+'/#homes');
        await page.locator('.property-card').first().waitFor();
      }
      const cards=page=>page.locator('.property-card').evaluateAll(items=>items.map(card=>({
        slug:card.dataset.propertySlug,
        text:card.innerText,
        link:card.querySelector('.property-details-line a').getAttribute('href'),
        image:card.querySelector('img')?.getAttribute('src'),
      })));
      assert.deepEqual(await cards(candidate),await cards(baseline),language+' collection parity');
      for (const property of records) {
        const route='/?listing='+property.slug+'#home/'+property.slug;
        for(const [page,base] of [[baseline,file.base],[candidate,stage.base]]) {
          await page.goto(base+route);
          await page.locator('.page-intro h1').waitFor();
        }
        const detail=page=>page.evaluate(()=>({
          text:[...document.querySelectorAll('.page-intro,.details-bar,.detail-body,.amenities')].map(e=>e.innerText),
          links:[...document.querySelectorAll('.listing-availability a,.details-bar a,.amenities a')].map(a=>a.getAttribute('href')),
          cover:document.querySelector('.detail-cover-photo')?.getAttribute('src'),
          gallery:[...document.querySelectorAll('[data-gallery-index] img')].map(img=>[img.getAttribute('src'),img.getAttribute('alt')]),
          pending:!!document.querySelector('.listing-photo-pending'),
        }));
        const rendered = await detail(candidate);
        assert.deepEqual(rendered,await detail(baseline),language+' '+property.slug);
        assert.deepEqual(rendered.gallery.map(([src])=>src),property.photos.map(({url})=>thumbnails.get(url)),property.slug+' thumbnail order');
        assert.equal(await candidate.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        assert.equal(await candidate.locator('[data-gallery-index]').count(),property.photos.length);
        if(property.contactOnly) {
          assert.equal(await candidate.locator('.detail-actions a').count(),0);
          assert.equal(await candidate.locator('[data-application-link]').isVisible(),false);
        }
        if (language==='en' && width===1440) {
          for (const [index,photo] of property.photos.entries()) {
            const url = new URL(photo.url,stage.base).href.split('?')[0];
            await candidate.locator('[data-gallery-index]').nth(index).click();
            await candidate.waitForFunction(url=>{
              const img=document.querySelector('.gallery-active');
              return img?.naturalWidth>0&&img.src.split('?')[0]===url;
            },url,{timeout:15000});
          }
        }
      }
    } finally {await context.close();}
  }
  return {listings:records.length,orderedGallerySelections:thumbCount,localMediaHashes:media.length,thumbnailHashes:thumbnails.size,renderedParity:layouts};
}

async function verifyLargeGallery(page, preview, stage, live, original) {
  const before = await live();
  await panel(page,'photos');
  assert.match(await page.locator('#photo-limit').textContent(),/40 photos/);
  assert.equal(await page.locator('.photo-card').count(),35);
  await capture(page,'desktop-troutwood-photo-editor');

  const sample = readFileSync(join(__dirname,'../assets/properties/115-colonial-drive/01.jpg'));
  const uploads = Array.from({length:6},(_,index)=>({name:`capacity-${index+1}.jpg`,mimeType:'image/jpeg',buffer:sample}));
  const objectCount=stage.env.PHOTOS.objects.size;
  await page.locator('#photo-upload').setInputFiles(uploads);
  await notice(page,'at most 40 photos');
  assert.equal(stage.env.PHOTOS.objects.size,objectCount);
  assert.equal(await page.locator('.photo-card').count(),35);

  await page.locator('#photo-upload').setInputFiles(uploads[0]);
  await notice(page,'Photos uploaded privately');
  await page.locator('[data-caption="35"]').fill('Disposable upload to test the gallery limit');
  await page.locator('#save').click();
  await notice(page,'Draft saved');
  assert.deepEqual(await live(),before);
  const privateUrl = (await page.locator('#photo-list img').last().getAttribute('src')).replace('/api/admin','');
  assert.equal((await fetch(stage.base+privateUrl)).status,404);
  await page.locator('#preview').click();
  await preview.locator('[data-gallery-index="35"]').waitFor();
  assert.equal(await preview.locator('[data-gallery-index]').count(),36);
  await page.getByRole('button',{name:'Close',exact:true}).click();

  await page.locator('[data-remove="35"]').click();
  await publish(page);
  const published = (await live()).find(record=>record.slug===original.slug);
  assert.deepEqual(published,original,'save and publish retain all 35 approved photos in order');
}

async function adminWorkflow(browser, stage, file) {
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  try {
    for(const host of [stage.base,file.base]) {
      await context.route(host+'/**',route=>route.continue({
        headers:{...route.request().headers(),'X-Test-Admin':'editor@example.com'},
      }));
    }
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(file.base+'/admin/');
    await page.locator('#catalogue-mode').waitFor();
    await page.goto(stage.base+'/admin/');
    await page.locator('.listing').first().waitFor();
    assert.equal(await page.locator('.listing').count(),6);
    await capture(page,'desktop-admin-six-listings');

    const live=async()=> (await (await fetch(stage.base+'/api/properties')).json()).properties;
    const before=await live();
    const existing=page.locator('.listing').filter({hasText:'8008 Troutwood Ct'});
    await existing.getByRole('button',{name:'Edit listing'}).click();
    const preview=page.frameLocator('#preview-frame');
    for(const field of ['rent','deposit','bedrooms','bathrooms']) assert.equal(await page.locator(`[name="${field}"]`).inputValue(),'');
    await page.locator('#save').click();
    await notice(page,'Draft saved');
    assert.deepEqual(await live(),before,'saving an imported draft must keep the published catalogue');
    const drafts=await (await context.request.get(stage.base+'/api/admin/properties',{headers:{'X-Test-Admin':'editor@example.com'}})).json();
    const troutwood=drafts.properties.find(row=>row.slug==='8008-troutwood-ct').property;
    const original=before.find(row=>row.slug==='8008-troutwood-ct');
    assert.equal(troutwood.catalogueOrder,5);
    assert.ok(troutwood.contactOnly&&troutwood.hideRent);
    assert.equal(troutwood.photoPending,undefined);
    assert.deepEqual(troutwood.photos,original.photos);
    await verifyLargeGallery(page,preview,stage,live,original);
    await page.locator('#back').click();
    await page.locator('.listing').filter({hasText:'115 Colonial Drive'}).getByRole('button',{name:'Preview draft'}).click();
    await preview.locator('.detail-cover-photo').evaluate(img=>img.decode());
    assert.match(await preview.locator('.detail-cover-photo').getAttribute('src'),/^\/assets\/properties\/115-colonial-drive\//);
    await page.getByRole('button',{name:'Close',exact:true}).click();

    await page.locator('#back').click();
    await page.locator('#new-property').click();
    const title='CMS rehearsal property';
    const slug='cms-rehearsal-property';
    const find=async()=> (await live()).find(p=>p.slug===slug);
    await page.locator('[name=name]').fill(title);
    await page.locator('[name=neighborhood]').fill('St. Matthews');
    await page.locator('[name=rent]').fill('1250');
    await page.locator('[name=deposit]').fill('1200');
    await panel(page,'description');
    await page.locator('[name=summary]').fill('Disposable listing for the CMS acceptance rehearsal.');
    await page.locator('[name=description]').fill('This listing is a local test fixture.');
    await page.locator('#save').click();
    await notice(page,'Draft saved');
    assert.equal(await find(),undefined);
    await panel(page,'photos');
    await page.locator('#photo-upload').setInputFiles(['01.jpg','02.jpg'].map(name=>({
      name,mimeType:'image/jpeg',buffer:readFileSync(join(__dirname,'../assets/properties/115-colonial-drive',name)),
    })));
    await notice(page,'Photos uploaded privately');
    await page.locator('[data-caption="0"]').fill('Rehearsal sample exterior');
    await page.locator('[data-caption="1"]').fill('Rehearsal sample interior');
    const urls=await page.locator('#photo-list img').evaluateAll(imgs=>imgs.map(img=>img.getAttribute('src').replace('/api/admin','')));
    assert.equal((await fetch(stage.base+urls[0])).status,404);
    await page.locator('[data-main="1"]').click();
    assert.match(await page.locator('.photo-card .badge').first().textContent(),/Main photo/);
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.locator('#photo-list').scrollIntoViewIfNeeded();
    await capture(page,'mobile-admin-reorder');
    await page.locator('#preview').click();
    await preview.locator('.detail-cover-photo').evaluate(img=>img.decode());
    assert.equal(await find(),undefined);
    await capture(page,'mobile-private-preview');
    await page.getByRole('button',{name:'Close',exact:true}).click();
    await publish(page);
    let current=await find();
    assert.equal(current.rent,1250);
    assert.equal(current.deposit,1200);
    assert.deepEqual(current.photos.map(p=>p.url),urls.slice().reverse());
    assert.equal((await fetch(stage.base+current.photos[0].url)).status,200);

    await panel(page,'details');
    await page.locator('[name=rent]').fill('1350');
    await page.locator('[name=deposit]').fill('1300');
    await page.locator('[name=availability]').selectOption('available');
    await page.locator('#save').click();
    await notice(page,'Draft saved');
    assert.deepEqual(await find(),current);
    await page.setViewportSize({width:1440,height:900});
    await panel(page,'review');
    await capture(page,'desktop-review-private-changes');
    await publish(page);
    current=await find();
    assert.equal(current.rent,1350);
    assert.equal(current.deposit,1300);
    assert.equal(current.availability,'available');

    const publicPage=await context.newPage();
    await publicPage.goto(stage.base+'/#home/'+slug);
    await publicPage.locator('.details-bar').waitFor();
    assert.match(await publicPage.locator('.details-bar').innerText(),/1,350/);
    assert.match(await publicPage.locator('.details-bar').innerText(),/1,300/);
    assert.equal(await publicPage.locator('.listing-availability .availability-badge').innerText(),'Available');
    assert.match(await publicPage.locator('.detail-cover-photo').getAttribute('src'),new RegExp(current.photos[0].url+'$'));
    await capture(publicPage,'desktop-published-rehearsal');

    const actions=page.locator('.more-actions');
    if(await actions.count()&&!await actions.evaluate(el=>el.open))await actions.locator('summary').click();
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#archive').click();
    await notice(page,'Property archived');
    assert.equal(await find(),undefined);
    assert.equal((await fetch(stage.base+current.photos[0].url)).status,404);
    await page.locator('.listing').filter({hasText:title}).getByRole('button',{name:'Edit listing'}).click();
    await publish(page);
    assert.deepEqual(await find(),current);
    await publicPage.reload();
    await publicPage.locator('.detail-cover-photo').evaluate(img=>img.decode());
    assert.deepEqual(errors,[]);
    return ['35-photo order preserved after save and publish','private preview of 36 photos','upload queue rejects 41 photos','create','private upload and reorder','set primary photo','private preview','publish','edit rent, deposit and availability','draft isolation','archive','republish','public detail checked'];
  } finally {await context.close();}
}

(async()=>{
  mkdirSync(evidence,{recursive:true});
  const {startServer}=await import('./cms-harness.mjs');
  const {candidateCatalogue,planReconciliation,reconciliationSQL}=await import('../scripts/reconcile-cms.mjs');
  const stage=await startServer(),file=await startServer({seed:false});
  file.env.PUBLIC_CATALOGUE_SOURCE='file';
  const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
  try {
    const {records,media,catalogueSha256}=candidateCatalogue();
    const snapshot=stage.env.DB.sqlite.prepare('SELECT * FROM properties ORDER BY slug').all();
    const initial=planReconciliation(snapshot);
    const approvals=Object.fromEntries(initial.blockers.map(x=>[x.slug,x.fingerprint]));
    const plan=planReconciliation(snapshot,approvals);
    assert.equal(stage.env.DB.sqlite.prepare(reconciliationSQL(plan)).all().length,6);
    const parity=await catalogueParity(browser,stage,file,records,media);
    const workflow=await adminWorkflow(browser,stage,file);
    const result={source:'Disposable SQLite and in-memory photo bucket. Legacy seed fixture.',catalogueSha256,parity,workflow};
    writeFileSync(join(evidence,'result.json'),JSON.stringify(result,null,2)+'\n');
    console.log(JSON.stringify(result,null,2));
  } finally {await browser.close();await Promise.all([stage.stop(),file.stop()]);}
})().catch(error=>{console.error(error);process.exitCode=1;});
