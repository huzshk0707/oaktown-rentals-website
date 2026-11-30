const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require('playwright');

const base = process.env.OAKTOWN_BASE_URL || 'http://127.0.0.1:8995';
const evidence = process.env.OAKTOWN_COMMUNITY_EVIDENCE;
const axePath = process.env.OAKTOWN_AXE_PATH;
const expected = new Map([
  ['St. Matthews', '115-colonial-drive'],
  ['Cherokee Triangle', '1106-cherokee-rd-unit-8'],
  ['Okolona', '4005-smallboat-ct'],
  ['Russell', '1824-w-madison'],
  ['New Albany', '208-sloemer-ave'],
  ['Fern Creek', '8008-troutwood-ct'],
]);
const resources = [
  'https://www.jefferson.kyschools.us/', 'https://louisvilleky.gov/',
  'https://www.gotolouisville.com/', 'https://www.lfpl.org/',
  'https://cityofnewalbany.com/', 'https://floydlibrary.org/',
];
const headline = {
  en: 'More than a home. A place to belong.',
  es: 'Más que una casa. Un lugar para sentirte en casa.',
};
const report = { base, layouts: [], links: [], assets: [] };
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

async function verifyAssets(page, paths) {
  for (const path of paths) {
    const response = await page.request.get(base + path);
    assert.equal(response.status(), 200, path);
    const hash = sha256(await response.body());
    assert.equal(hash, sha256(readFileSync(join(__dirname, '..', path.slice(1)))), path);
    report.assets.push({ path, sha256: hash });
  }
}

async function community(page) {
  const status = await page.goto(base + '/#community');
  assert.equal(status.status(), 200);
  await page.locator('.community-opening').waitFor();
}

async function checkLayout(browser, width, language) {
  const page = await browser.newPage({
    viewport: { width, height: width > 750 ? 940 : 844 },
    hasTouch: width <= 750, reducedMotion: 'reduce',
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.addInitScript(lang => localStorage.setItem('oaktown-language', lang), language);
    await community(page);
    await page.getByRole('heading', { name: headline[language], level: 1 }).waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    assert.ok(await page.locator('.sky-header').isVisible());
    assert.ok(await page.locator('#footer').isVisible());
    assert.deepEqual(await page.locator('.community-card h3').allTextContents(), [...expected.keys()]);
    assert.deepEqual(await page.locator('.community-resource-list a').evaluateAll(links => links.map(link => link.href)), resources);
    const creditList = page.locator('.community-credits');
    assert.equal(await creditList.locator('li').count(), 7);
    assert.ok(await creditList.locator('a[href*="creativecommons.org/licenses/by-sa/4.0/"]').count());
    const geometry = await page.locator('#app').evaluate(app => {
      const copy = app.querySelector('.community-opening-copy').getBoundingClientRect();
      const image = app.querySelector('.community-skyline').getBoundingClientRect();
      return {
        stacked: copy.bottom <= image.top,
        sideBySide: copy.right <= image.left,
        overflow: document.documentElement.scrollWidth > innerWidth,
        columns: getComputedStyle(app.querySelector('.community-card-list')).gridTemplateColumns.split(' ').length,
      };
    });
    assert.equal(geometry.stacked, width <= 750, `${width}px ${language} opening`);
    assert.equal(geometry.sideBySide, width > 750);
    assert.equal(geometry.overflow, false);
    assert.equal(geometry.columns, width <= 550 ? 1 : width <= 950 ? 2 : 3);
    for (const card of await page.locator('.community-card').all()) await card.scrollIntoViewIfNeeded();
    const images = await page.locator('#app img').evaluateAll(async nodes => {
      await Promise.all(nodes.map(node => node.decode()));
      return nodes.map(node => [new URL(node.src).pathname, node.naturalWidth]);
    });
    assert.equal(images.length, 7);
    assert.equal(new Set(images.map(([path]) => path)).size, 7);
    assert.ok(images.every(([, size]) => size > 0));
    if (width === 1440 && language === 'en') {
      await verifyAssets(page, ['/community.js', '/community.css', ...images.map(([path]) => path)]);
    }
    if (evidence && ((width === 1440 && language === 'en') || width === 390)) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      const label = width === 1440 ? 'desktop' : 'mobile';
      await page.screenshot({ path: join(evidence, `${label}-${language}.jpg`), quality: 89, fullPage: true });
    }
    if (axePath) {
      await page.addScriptTag({ path: axePath });
      await creditList.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await creditList.getAttribute('open'), '');
      const issues = await page.evaluate(async () => (await axe.run('#app', {
        runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'],
      })).violations.map(rule => rule.id));
      assert.deepEqual(issues, [], `${width}px ${language} accessibility`);
    }
    const firstCard = page.locator('.community-card a').first();
    await firstCard.focus();
    assert.equal(await firstCard.locator('.community-card-action .icon').evaluate(node => getComputedStyle(node).transform), 'none');
    assert.deepEqual(errors, []);
    report.layouts.push({ width, language, ...geometry, loadedPhotos: images.length, axe: axePath ? 'pass' : 'skipped' });
  } finally { await page.close(); }
}

async function assertListing(page, neighborhood, slug) {
  await page.locator('#home-search').waitFor();
  await page.waitForFunction(({ neighborhood, slug }) => {
    const form = document.getElementById('home-search');
    const cards = [...document.querySelectorAll('.property-card:not([hidden])')];
    return form.elements.neighborhood.value === neighborhood && cards.length === 1 && cards[0].dataset.propertySlug === slug;
  }, { neighborhood, slug });
}

async function checkFilterLinks(browser) {
  for (const [device, language] of [['desktop', 'en'], ['mobile', 'es']]) {
    const mobile = device === 'mobile';
    const page = await browser.newPage({
      viewport: { width: mobile ? 390 : 1440, height: 900 },
      reducedMotion: 'reduce', hasTouch: mobile,
    });
    try {
      await page.addInitScript(lang => {
        if (!localStorage.getItem('oaktown-language')) localStorage.setItem('oaktown-language', lang);
      }, language);
      await community(page);
      await page.locator('.community-discover').focus();
      await page.keyboard.press('Enter');
      await page.waitForURL('**/#community-neighborhoods');
      await page.locator('.community-card-list').waitFor();
      await page.goBack();
      await page.waitForURL('**/#community');
      for (const [neighborhood, slug] of expected) {
        const link = page.locator(`.community-card a[href="#homes?neighborhood=${encodeURIComponent(neighborhood)}"]`);
        if (mobile) await link.tap();
        else {
          await link.focus();
          await page.keyboard.press('Enter');
        }
        await assertListing(page, neighborhood, slug);
        const selected = new URL(page.url()).hash;
        assert.equal(selected, '#homes?neighborhood=' + encodeURIComponent(neighborhood));
        const detailsHref = '#home/' + slug;
        assert.ok(await page.locator(`.property-card:not([hidden]) a[href="${detailsHref}"]`).count());
        await page.goBack();
        await page.waitForURL('**/#community');
        await page.locator('.community-card-list').waitFor();
        await page.goForward();
        await assertListing(page, neighborhood, slug);
        await page.goBack();
        await page.waitForURL('**/#community');
        report.links.push({ device, language, neighborhood, slug });
      }
      await page.goto(base + '/#homes?neighborhood=Fern%20Creek');
      await assertListing(page, 'Fern Creek', expected.get('Fern Creek'));
      const form = page.locator('#home-search');
      await form.locator('select[name=neighborhood]').selectOption('Russell');
      await form.locator('button[type=submit]').click();
      await assertListing(page, 'Russell', expected.get('Russell'));
      await form.locator('button[type=reset]').click();
      assert.equal(await page.locator('.property-card:not([hidden])').count(), 6);
      await page.goto(base + '/#homes?neighborhood=Invalid%20name');
      await page.waitForFunction(() => document.querySelectorAll('.property-card:not([hidden])').length === 6);
    } finally { await page.close(); }
  }
}

async function checkMotion(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 940 }, reducedMotion: 'no-preference' });
  try {
    await community(page);
    const firstCard = page.locator('.community-card a').first();
    await firstCard.hover();
    const transform = () => firstCard.locator('img').evaluate(img => getComputedStyle(img).transform);
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.community-card img')).transform !== 'none');
    assert.notEqual(await transform(), 'none');
    await page.locator('[data-motion-shortcut]').click();
    await firstCard.hover();
    assert.equal(await transform(), 'none');
    report.motion = 'Photo and arrow motion respects the site preference and the OS setting.';
  } finally { await page.close(); }
}

(async () => {
  if (evidence) mkdirSync(evidence, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    for (const width of [1440, 768, 390, 320]) {
      for (const language of ['en', 'es']) await checkLayout(browser, width, language);
    }
    await checkFilterLinks(browser);
    await checkMotion(browser);
    if (evidence) writeFileSync(join(evidence, 'community-browser.json'), JSON.stringify(report, null, 2) + '\n');
    console.log(`Passed ${report.layouts.length} layouts, ${report.links.length} keyboard/touch filtered journeys, ${report.assets.length} asset hashes and motion checks.`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
