const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..','mint-mojo',name),'utf8');
const js=read('mint-mojo.js');
const setup=js.slice(js.indexOf('  const asset'),js.indexOf('  function render()'));
const start=js.indexOf('    main.innerHTML = `')+'    main.innerHTML = '.length;
const end=js.indexOf(";\n    main.querySelector('[name=arrival]')",start);
const render=Function('languageArg',setup.replace("let language = 'en';","let language = languageArg;")+'\nreturn '+js.slice(start,end)+';');
for(const language of ['en','es']) {
  test('coastal design preserves stay and inquiry: '+language,()=>{
    const output=render(language);
    for(const fragment of ['id="stay"','id="house"','id="photos"','id="little-things"','id="island"','id="evening"','id="inquire"','id="questions"','class="mint-hero-explore"','class="mint-amenities-panel"','mint-inquiry-label','pool-at-night.jpg','name="arrival"','name="departure"','mailto:joejrandles@yahoo.com','sms:+15025001070','https://www.airbnb.co.in/rooms/679772407380305795','data-inquiry-email','data-inquiry-text',language==='en'?'DATE INQUIRY · NO PAYMENT':'CONSULTA DE FECHAS · SIN PAGO']) assert.ok(output.includes(fragment),fragment);
    assert.equal((output.match(/data-mint-thumb="/g)||[]).length,19);
    assert.doesNotMatch(output,/undefined|NaN/);
    assert.ok(read('index.html').includes('data-copy="navAmenities"'));
  });
}
