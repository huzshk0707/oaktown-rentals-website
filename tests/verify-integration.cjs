// Read-only verification for the six-listing integration. No photo interception.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const { resolve } = require('node:path');

const base = process.env.OAKTOWN_BASE_URL || 'http://127.0.0.1:8942';
const hosted = new URL(base).protocol === 'https:';
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const expected = {
  '115-colonial-drive': 19,
  '4005-smallboat-ct': 17,
  '1106-cherokee-rd-unit-8': 9,
  '1824-w-madison': 15,
  '208-sloemer-ave': 8,
  '8008-troutwood-ct': 35
};
const manifest = JSON.parse(readFileSync(resolve(__dirname,'../docs/oaktown-photography/manifest.json'),'utf8'));
const galleries = manifest.records.filter(record=>record.disposition==='gallery');
const galleryRecords = Object.groupBy(galleries,record=>record.property);
const galleryOrder = slug => (galleryRecords[slug] || []).sort((a,b)=>a.publishedGalleryPosition-b.publishedGalleryPosition);
const evidence = process.env.OAKTOWN_PHOTOGRAPHY_EVIDENCE;
const axePath = process.env.OAKTOWN_AXE_PATH;
const result = { base, hosted, assets: [], properties: [], accessibility: [], errors: [] };

(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    if(evidence) mkdirSync(evidence,{recursive:true});
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
    page.on('pageerror', error => result.errors.push(error.message));
    const initialPhotoRequests = new Set();
    const trackPhoto = request => {
      const path = new URL(request.url()).pathname;
      if(path.startsWith('/assets/properties/')) initialPhotoRequests.add(path);
    };
    page.on('request',trackPhoto);
    const status = await page.goto(base + '/');
    assert.equal(status.status(), 200);
    await page.locator('.property-card').first().waitFor();
    const records = await page.evaluate(() => {
      const { properties, images } = window.OAKTOWN_DATA;
      return properties.map(p => ({ slug: p.slug, photos: images[p.imageKey] }));
    });
    assert.deepEqual(Object.fromEntries(records.map(p => [p.slug, p.photos.length])), expected);
    page.off('request',trackPhoto);
    const leads = new Set(records.map(record=>record.photos[0]).filter(Boolean));
    assert.ok([...initialPhotoRequests].every(path=>leads.has(path)),'Only card leads may be fetched on the homepage');
    result.initialPhotoRequests = [...initialPhotoRequests];
    // Use Chromium's network session for the served-byte checks as well as images.
    const request = (path, type) => page.evaluate(async ({ path, type }) => {
      const response = await fetch(path);
      const result = { status: response.status };
      if (type === 'json') result.value = await response.json();
      if (type === 'text') result.value = await response.text();
      if (type === 'sha256' && response.ok) {
        const digest = await crypto.subtle.digest('SHA-256', await response.arrayBuffer());
        result.value = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
      }
      return result;
    }, { path, type });
    const verifyAsset = async path => {
      const { status, value } = await request(path, 'sha256');
      assert.equal(status, 200, path);
      assert.equal(value, sha256(readFileSync(resolve(__dirname, '..', path.slice(1)))), path);
      result.assets.push({ path, sha256: value });
    };
    for (const path of ['/data.js', '/app.js', '/property-cards.js', '/collection.js', '/collection.css', '/signature.js', '/signature.css', '/cms-client.js', '/sky-header.js', '/sky-header.css', '/mint-mojo/mint-mojo.js', '/mint-mojo/mint-mojo.css', '/assets/signature/oaktown-wordmark-transparent.png']) await verifyAsset(path);
    for(const derivative of manifest.records.find(record=>record.derivatives).derivatives) await verifyAsset(derivative.path);
    if (hosted) {
      assert.deepEqual(await request('/api/properties', 'json'), { status: 200, value: { mode: 'file' } });
      assert.match((await request('/robots.txt', 'text')).value, /Disallow:\s*\//);
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
      assert.ok([401, 403, 503].includes((await request('/api/admin/properties')).status));
      assert.equal((await request('/docs/oaktown-signature/phase2d/prototypes/index.html')).status, 404);
    }
    for (const { slug, photos } of records) {
      const local = photos.filter(path => path.startsWith('/assets/properties/'));
      assert.equal(local.length, expected[slug],slug);
      const ordered = galleryOrder(slug);
      assert.deepEqual(photos,ordered.map(record=>record.output.path));
      await page.goto(base + '/#home/' + slug);
      await page.locator('.page-intro h1').waitFor();
      const thumbs = page.locator('[data-gallery-index]');
      assert.equal(await thumbs.count(), photos.length, slug);
      if (!photos.length) assert.equal(await page.locator('#gallery,[data-cover-gallery]').count(), 0);
      const thumbnailPaths = await thumbs.locator('img').evaluateAll(images=>images.map(img=>img.getAttribute('src')));
      assert.deepEqual(thumbnailPaths,ordered.map(record=>record.thumbnail.path),slug+' thumbnail order');
      for (const record of ordered) for(const entry of [record.output,record.thumbnail]) {
        await verifyAsset(entry.path);
        assert.equal(entry.sha256,result.assets.at(-1).sha256);
      }
      for (const [index, path] of photos.entries()) {
        const url = new URL(path, base).href.split('?')[0];
        await thumbs.nth(index).click();
        await page.waitForFunction(url => {
          const photo = document.querySelector('.gallery-active');
          return photo?.naturalWidth > 0 && photo.src.split('?')[0] === url;
        }, url, { timeout: 15000 });
      }
      if(evidence) {
        if(photos.length) {
          await thumbs.first().click();
          await page.locator('.gallery-active').evaluate(img=>img.decode());
          await page.locator('.gallery-main').scrollIntoViewIfNeeded();
        }
        await page.screenshot({path:resolve(evidence,'desktop-'+slug+'.jpg'),type:'jpeg',quality:87});
        const phone=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
        try {
          await phone.addInitScript(()=>localStorage.setItem('oaktown-language','es'));
          await phone.goto(base+'/#home/'+slug);
          await phone.locator('.page-intro h1').waitFor();
          if(photos.length) {
            await phone.locator('.gallery-active').evaluate(img=>img.decode());
            await phone.locator('.gallery-main').scrollIntoViewIfNeeded();
          }
          await phone.screenshot({path:resolve(evidence,'mobile-'+slug+'.jpg'),type:'jpeg',quality:87});
        } finally { await phone.close(); }
      }
      result.properties.push({ slug, local: local.length, gallerySelections: photos.length });
    }
    for (const width of [320, 390, 768, 1440]) for (const language of ['en', 'es']) {
      const view = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      view.on('pageerror', error => result.errors.push(error.message));
      await view.addInitScript(lang => localStorage.setItem('oaktown-language', lang), language);
      for (const route of ['homes', ...Object.keys(expected).map(slug => 'home/' + slug)]) {
        await view.goto(base + '/#' + route);
        await view.locator(route === 'homes' ? '.property-card' : '.page-intro h1').first().waitFor();
        assert.equal(await view.locator('html').getAttribute('lang'), language);
        assert.equal(await view.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, width + ' ' + route);
        if (route !== 'homes') {
          assert.equal(await view.locator('.mini-cards,.mini-card').count(), 0);
          assert.equal(await view.getByRole('heading', { name: /Find your next favorite place|Descubre otra vivienda/ }).count(), 0);
          assert.equal(await view.locator('.amenities + #contact:last-child').count(), 1);
          assert.equal(await view.locator('#footer').isVisible(), true);
          assert.equal(await view.locator('.listing-intro-copy .back-link').getAttribute('href'), '#homes');
        }
        if (route.endsWith('sloemer-ave')) {
          assert.match(await view.locator('.details-bar').innerText(), language === 'en' ? /Ask for pricing/ : /Consultar precio/i);
          assert.equal(await view.locator('.listing-availability .availability-badge').count(), 0);
        }
        const ownerPrices = {'115-colonial-drive':1699,'4005-smallboat-ct':1400,'1106-cherokee-rd-unit-8':899,'1824-w-madison':1100};
        const ownerPrice = ownerPrices[route.split('/').pop()];
        if (ownerPrice) {
          const amount = new Intl.NumberFormat(language === 'es' ? 'es-US' : 'en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(ownerPrice);
          const values = await view.locator('.details-bar .detail-stat strong').allTextContents();
          assert.deepEqual(values.slice(0,2), [amount,amount]);
        }
        if (route.endsWith('madison')) assert.equal(await view.locator('.listing-availability .availability-badge').count(), 0);
        if (route.endsWith('troutwood-ct')) {
          assert.equal(await view.locator('.listing-availability .availability-badge').textContent(), language === 'en' ? 'Coming soon' : 'Próximamente');
          assert.doesNotMatch(await view.locator('.listing-intro-copy').innerText(), /2027/);
          const updates = view.locator('.listing-availability a[href^="sms:"]');
          assert.equal((await updates.textContent()).trim(), language === 'en' ? 'Contact for Updates' : 'Consultar novedades');
          assert.equal(await updates.evaluate(el => getComputedStyle(el).borderRadius), '12px');
          assert.equal(await view.locator('.detail-actions a[target=_blank]').count(), 0);
          assert.equal(await view.locator('#gallery [data-gallery-index]').count(), expected['8008-troutwood-ct']);
          assert.equal(await view.locator('#listing-photo-history').count(), 0);
        }
        if (axePath) {
          if (!await view.evaluate(() => !!window.axe)) await view.addScriptTag({ path: axePath });
          const scan = await view.evaluate(async () => {
            const report = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } });
            return {
              violations: report.violations.map(x => ({ id: x.id, targets: x.nodes.map(n => n.target) })),
              incomplete: report.incomplete.map(x => ({ id: x.id, count: x.nodes.length }))
            };
          });
          result.accessibility.push({ width, language, route, ...scan });
        }
      }
      await view.close();
    }
    assert.deepEqual(result.errors, []);
    assert.ok(result.accessibility.every(scan => !scan.violations.length), 'See recorded axe violations');
    console.log(`PASS: six records, ${galleries.length} local full-size photos and ${galleries.length} thumbnails, ${galleries.length} ordered image selections, eight responsive language/width pairs.`);
  } finally {
    if (process.env.OAKTOWN_REPORT) writeFileSync(process.env.OAKTOWN_REPORT, JSON.stringify(result, null, 2) + '\n');
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
