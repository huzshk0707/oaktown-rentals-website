const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=(process.env.OAKTOWN_BASE_URL||'http://127.0.0.1:8930').replace(/\/$/,'');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.OAKTOWN_CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--no-sandbox']});
  try{
    for(const language of ['en','es']){
      const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:900}});
      await page.addInitScript(lang=>{localStorage.setItem('oaktown-language',lang);localStorage.setItem('oaktown-layout','gallery');},language);
      await page.goto(base+'/#homes');
      const cards=page.locator('.property-card:not([hidden])');
      assert.equal(await cards.count(),6);
      assert.equal(await page.locator('#homes').getAttribute('data-layout'),'grid');
      assert.equal(await page.locator('[data-layout-button],[data-collection-step],[data-card-photo-step],[data-card-photo-index]').count(),0);
      for(const width of [320,390,768,1024,1440,1920]){
        await page.setViewportSize({width,height:900});
        const columns=await page.locator('.property-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert.equal(columns,width>=1280?3:width<=700?1:2);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      }
      await page.setViewportSize({width:1440,height:900});
      await page.locator('[name=neighborhood]').selectOption('Cherokee Triangle');
      await page.locator('#home-search [type=submit]').click();
      assert.equal(await cards.count(),1);
      await page.locator('[name=bedrooms]').selectOption('3');
      await page.locator('#home-search [type=submit]').click();
      assert.equal(await page.locator('.search-empty').isVisible(),true);
      await page.locator('#home-search [type=reset]').click();
      assert.equal(await cards.count(),6);
      const first=cards.first().locator('.property-image');
      const initial=await first.getAttribute('src');
      await first.hover();await page.waitForTimeout(1800);
      assert.equal(await first.getAttribute('src'),initial);
      assert.equal(await cards.locator('.property-preview').count(),0);
      await cards.first().locator('.property-image-wrap').click();
      const cover=page.locator('.detail-cover-photo'), gallery=page.locator('.gallery-active');
      await cover.waitFor();
      const lead=await cover.getAttribute('src');
      assert.equal(lead,initial);
      await page.locator('[data-gallery-index="2"]').click();
      assert.notEqual(await gallery.getAttribute('src'),lead);
      assert.equal(await cover.getAttribute('src'),lead);
      await page.locator('[data-open-gallery]').click();
      await page.keyboard.press('ArrowRight');
      assert.equal(await cover.getAttribute('src'),lead);
      await page.keyboard.press('Escape');
      await page.locator('[data-cover-gallery]').click();
      assert.equal(await page.locator('.lightbox-image img').getAttribute('src'),lead);
      await page.keyboard.press('Escape');
      await page.goBack();
      assert.equal(await cards.count(),6);
      assert.equal(await page.locator('#homes').getAttribute('data-layout'),'grid');
      await page.close();
    }
    const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
    await page.goto(base+'/#home/115-colonial-drive');
    await page.locator('.gallery-main').scrollIntoViewIfNeeded();
    const lead=await page.locator('.detail-cover-photo').getAttribute('src');
    const original=await page.locator('.gallery-active').getAttribute('src');
    await page.locator('.gallery-active').evaluate(img=>img.decode());
    await page.waitForFunction(old=>document.querySelector('.gallery-active').getAttribute('src')!==old,original,{timeout:10000});
    assert.equal(await page.locator('.detail-cover-photo').getAttribute('src'),lead);
    const fill=page.locator('.gallery-thumbs .active .photo-fill');
    assert.equal(await fill.evaluate(el=>getComputedStyle(el.parentElement).inset),'0px');
    assert.ok(await fill.evaluate(el=>el.getAnimations().some(a=>a.effect.getTiming().duration===6000)));
    await page.locator('[data-playback]').click();
    const paused=await page.locator('.gallery-active').getAttribute('src');
    await page.waitForTimeout(6500);
    assert.equal(await page.locator('.gallery-active').getAttribute('src'),paused);
    await page.close();
  }finally{await browser.close();}
  console.log('Static grid, filters, lead photo, gallery, white thumbnail playback, EN/ES and responsive columns verified.');
})().catch(e=>{console.error(e);process.exit(1)});
