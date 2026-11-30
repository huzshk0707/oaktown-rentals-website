const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const source = read('app.js');
const renderer = Function(source.slice(source.indexOf('function renderContactPage('), source.indexOf('  function resourcePage(section)')) + '\nreturn renderContactPage;')();
const data = Function('const window={};\n' + read('data.js') + '\nreturn window.OAKTOWN_DATA;')();
const handlerSource = source.match(/app\.addEventListener\('change',e=>\{[\s\S]*?\n  \}\);/)[0];
for (const language of ['en','es']) {
  test('Contact links, catalogue and SMS routing: ' + language, () => {
    const html = renderer(data, data.properties, language);
    for (const fragment of ['id="contact"', 'href="sms:+15026010080"', '(502) 601-0080', 'href="mailto:oaktown.rentals10@gmail.com"', 'href="tel:+15025001070"', 'href="mailto:'+data.email+'"', 'href="#homes"', 'href="#faq"', 'href="'+data.applicationUrl+'"', data.mailingAddress, 'for="contact-property"', 'data-contact-send']) assert.ok(html.includes(fragment), fragment);
    const link = { href: '' }; let handler;
    const app = { querySelector: () => link, addEventListener: (_, cb) => handler = cb };
    const showingUrl = Function('language', source.match(/const showingUrl = p => [^\n]+/)[0] + '\nreturn showingUrl;')(language);
    Function('app','P','DATA','showingUrl',handlerSource)(app,data.properties,data,showingUrl);
    for (const property of data.properties) {
      assert.ok(html.includes('value="'+property.slug+'"'));
      handler({ target: { matches: () => true, value: property.slug } });
      assert.equal(link.href, showingUrl(property).replace(/^sms:[^?]+/, data.preferredSmsHref));
      assert.ok(decodeURIComponent(link.href).includes(property.name));
    }
    handler({ target: { matches: () => true, value: '' } });
    assert.equal(link.href, 'sms:+15026010080');
  });
}
