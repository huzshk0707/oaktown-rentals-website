import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const scope={window:{},URL};
const read=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
vm.runInNewContext(read('data.js'),scope);
vm.runInNewContext(read('property-cards.js'),scope);
const DATA=scope.window.OAKTOWN_DATA, C=scope.window.OaktownCards;
const P=DATA.properties, s=P.find(p=>p.slug==='208-sloemer-ave'), tr=P.find(p=>p.slug==='8008-troutwood-ct');
test('six unique catalogue records and verified new facts',()=>{
 assert.equal(P.length,6);assert.equal(new Set(P.map(p=>p.slug)).size,6);
 assert.equal(s.city,'New Albany, IN 47150');assert.equal(s.bedrooms,3);assert.equal(s.bathrooms,2);
 assert.equal(s.squareFootage,1400);assert.equal(s.rent,null);assert.equal(s.deposit,null);
 assert.equal(tr.city,'Louisville, KY 40291');assert.equal(tr.availability,'coming_soon');
 assert.equal(tr.rent,null);assert.equal(tr.deposit,null);assert.equal(tr.bedrooms,4);assert.equal(tr.bathrooms,2);assert.equal(tr.squareFootage,1694);
 assert.equal(tr.hideRent,true);assert.equal(tr.contactOnly,true);
});
for(const language of ['en','es']){
 test(language+' card and detail output handles unconfirmed terms and photo absence',()=>{
  const t=k=>k, localized=(p,k)=>language==='es'&&p[k+'Es']?p[k+'Es']:p[k];
  const renderer=C.create({data:DATA,getLanguage:()=>language,t,localized,imageEl:()=>'<img>',inquiryUrl:()=> 'sms:test'});
  const price=language==='en'?'Ask for pricing':'Consultar precio';
  const status=language==='en'?'Coming soon':'Próximamente';
  const sh=renderer.render(s,4,6),th=renderer.render(tr,5,6);
  assert.ok(sh.replace(/<[^>]*>/g,'').includes(price));assert.ok(sh.includes('05 / 06'));
  assert.ok(th.includes(status));assert.ok(!th.includes(price));assert.ok(th.includes('4 beds'));assert.ok(th.includes('2 baths'));assert.ok(th.includes(language==='en'?'1,694 sq ft':'1,694 pies²'));
  assert.doesNotMatch(sh+th,/undefined|NaN|null beds|0 Photos/);
  const a=read('app.js'),detail=a.slice(a.indexOf('  function detailPage('),a.indexOf('  function confirmAction('));
  const renderDetail=new Function('DATA','P','language','t','localized','photo','money','window','availabilityLabel','availabilityBadge','showingUrl','inquiryUrl','inquiryEmailUrl','imageEl','arrow','contactSection','cards',detail+'\nreturn detailPage;')(DATA,P,language,t,localized,p=>C.gallery(DATA,p)[0],n=>C.formatMoney(n,language),scope.window,p=>C.availabilityLabel(p,language),p=>C.availabilityLabel(p,language),()=> 'sms:test',()=> 'sms:test',()=> 'mailto:test@example.com',()=>'<img>','',()=> '',renderer);
  const sd=renderDetail(s),td=renderDetail(tr);
  assert.ok(sd.includes(price));assert.ok(td.includes(status));assert.ok(td.includes('1,694'));assert.doesNotMatch(td,/navApply|NaN|undefined|null beds/);
  if(!C.gallery(DATA,tr).length)assert.doesNotMatch(td,/id="gallery"|data-open-gallery/);
 });
}


test('owner-confirmed November 30 rent and deposit',()=>{
 const expected={'115-colonial-drive':1699,'4005-smallboat-ct':1400,'1106-cherokee-rd-unit-8':899,'1824-w-madison':1100};
 for(const [slug,amount] of Object.entries(expected)){
  const p=P.find(p=>p.slug===slug);assert.equal(p.rent,amount);assert.equal(p.deposit,amount);
 }
 assert.equal(s.rent,null);assert.equal(s.deposit,null);assert.equal(tr.rent,null);assert.equal(tr.deposit,null);
});
