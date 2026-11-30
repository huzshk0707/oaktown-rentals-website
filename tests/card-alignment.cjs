const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=(process.env.OAKTOWN_BASE_URL||'http://127.0.0.1:8930').replace(/\/$/,'');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.OAKTOWN_CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:['--no-sandbox']});
  const page=await browser.newPage({reducedMotion:'reduce'});
  const close=(values,label)=>assert.ok(Math.max(...values)-Math.min(...values)<=2,label+': '+values.join(','));
  try {
    for(const language of ['en','es']){
      await page.addInitScript(lang=>localStorage.setItem('oaktown-language',lang),language);
      for(const width of [320,390,768,1440,1920]){
        await page.setViewportSize({width,height:900});
        await page.goto(base+'/#homes');
        if(await page.locator('html').getAttribute('lang')!==language)await page.locator('#language-switch').click();
        for(const layout of ['grid']){
          assert.equal(await page.locator('#homes').getAttribute('data-layout'),'grid');
          const cards=page.locator('.property-card:not([hidden])');
          assert.equal(await cards.count(),6);
          const bounds=await cards.evaluateAll(elements=>elements.map(el=>{
            const r=el.getBoundingClientRect(),q=selector=>el.querySelector(selector).getBoundingClientRect();
            return {width:r.width,height:r.height,rail:q('.property-price').width,name:q('.property-name').top-r.top,neighborhood:q('.property-neighborhood').top-r.top,location:q('.property-location').top-r.top,specs:q('.card-specs').top-r.top,link:r.bottom-q('.property-details-line>a').bottom,arrow:r.bottom-q('.card-detail-link').bottom};
          }));
          for(const key of ['width','height','rail','name','neighborhood','location','specs','link','arrow'])close(bounds.map(b=>b[key]),language+' '+width+' '+layout+' '+key);
          const label=page.locator('.property-price-label');
          assert.equal(await label.count(),1);
          assert.deepEqual(await label.locator(':scope > span').allTextContents(),language==='en'?['Ask for','pricing']:['Consultar','precio']);
          assert.equal(await label.evaluate(el=>[...el.children].every(child=>child.scrollWidth<=child.clientWidth+1)),true,'Unpriced word overflow');
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
          assert.equal(await cards.locator('[data-card-photo-step="1"]').count(),0);
        }
      }
    }
  } finally {await browser.close();}
  console.log('Card alignment, price rails, two-line labels, controls and document overflow verified.');
})().catch(e=>{console.error(e);process.exit(1)});
