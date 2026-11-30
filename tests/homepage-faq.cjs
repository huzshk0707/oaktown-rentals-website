const assert = require('node:assert/strict');
const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require('playwright');

const base = process.env.OAKTOWN_BASE_URL || 'http://127.0.0.1:8992';
const evidence = process.env.OAKTOWN_FAQ_EVIDENCE;
const axePath = process.env.OAKTOWN_AXE_PATH;
const reports = [];
const expectedHeading = { en: 'A few things to know.', es: 'Algunas cosas que conviene saber.' };
const expectedLink = { en: 'View All FAQs', es: 'Ver todas las preguntas frecuentes' };

async function checkLayout(browser, width, language) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width < 821, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.addInitScript(lang => localStorage.setItem('oaktown-language', lang), language);
    await page.goto(base + '/');
    const faq = page.locator('.home-faq');
    const questions = faq.locator('summary');
    const opened = faq.locator('details[open]');
    const link = faq.getByRole('link', { name: expectedLink[language] });
    await faq.getByRole('heading', { name: expectedHeading[language] }).waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    assert.equal(await page.locator('#cudejoe + .home-faq:last-child').count(), 1);
    assert.equal(await page.locator('#footer').isVisible(), true);
    assert.equal(await page.locator('.property-card').count(), 6);
    assert.equal(await questions.count(), 5);
    assert.equal(await opened.count(), 0);
    assert.equal(await link.getAttribute('href'), '#faq');
    const geometry = await faq.evaluate(section => {
      const intro = section.querySelector('.home-faq-intro').getBoundingClientRect();
      const list = section.querySelector('.home-faq-questions').getBoundingClientRect();
      return {
        stacked: intro.bottom <= list.top + 1,
        columns: intro.right < list.left,
        noOverflow: document.documentElement.scrollWidth <= innerWidth,
        heights: Array.from(section.querySelectorAll('summary'), node => node.getBoundingClientRect().height),
      };
    });
    assert.equal(geometry.stacked, width <= 820, `${width}px ${language} stacking`);
    assert.equal(geometry.columns, width > 820, `${width}px ${language} columns`);
    assert.ok(geometry.noOverflow && geometry.heights.every(height => height >= 44));
    const pairs = await faq.locator('details').evaluateAll(items => items.map(item => [
      item.querySelector('summary').textContent.trim(), item.querySelector('p').textContent.trim(),
    ]));
    if (evidence && width === 1440 && language === 'en') await faq.screenshot({ path: join(evidence, 'desktop-faq.jpg'), quality: 90 });
    if (evidence && width === 768 && language === 'es') await faq.screenshot({ path: join(evidence, 'tablet-faq-es.jpg'), quality: 90 });

    // The CTA and summary elements participate in the normal keyboard focus order.
    await link.focus();
    await page.keyboard.press('Tab');
    assert.ok(await questions.first().evaluate(el => el === document.activeElement && el.matches(':focus-visible')));
    await page.keyboard.press('Enter');
    assert.equal(await opened.count(), 1);
    assert.equal(await faq.locator('details').first().getAttribute('open'), '');
    await page.keyboard.press('Tab');
    assert.ok(await questions.nth(1).evaluate(el => el === document.activeElement));
    await page.keyboard.press('Space');
    assert.equal(await opened.count(), 1);
    assert.equal(await faq.locator('details').nth(1).getAttribute('open'), '');
    assert.equal(await faq.locator('details').first().getAttribute('open'), null);
    const accessibility = [];
    if (axePath) await page.addScriptTag({ path: axePath });
    async function scan(state) {
      if (!axePath) return;
      const issues = await page.evaluate(async () => {
        const report = await axe.run('.home-faq', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] });
        return report.violations.map(rule => rule.id);
      });
      assert.deepEqual(issues, [], `${width}px ${language} ${state}`);
      accessibility.push({ state, violations: issues });
    }
    await scan('open');
    await page.keyboard.press('Enter');
    assert.equal(await opened.count(), 0);
    assert.equal(await questions.nth(1).evaluate(node => getComputedStyle(node.querySelector('.home-faq-icon'), '::after').transitionDuration), '0s');
    await scan('closed');
    if (width <= 820) {
      await questions.nth(2).tap();
      assert.equal(await opened.count(), 1);
      if (evidence && width === 390) {
        await faq.screenshot({ path: join(evidence, `mobile-faq-${language}.jpg`), quality: 90 });
      }
      await questions.nth(2).tap();
      assert.equal(await opened.count(), 0);
    }

    await link.click();
    await page.waitForURL('**/#faq');
    const dedicated = page.locator('#faq .faq-item');
    await dedicated.first().waitFor();
    const originals = await dedicated.evaluateAll(items => items.map(item => [
      item.querySelector('summary').textContent.trim(), item.querySelector('.faq-answer').textContent.trim(),
    ]));
    assert.deepEqual(pairs, [4, 0, 1, 3, 2].map(index => originals[index]));
    await page.goBack();
    await faq.waitFor();
    assert.equal(await opened.count(), 0);
    assert.deepEqual(errors, []);
    reports.push({ width, language, layout: geometry.stacked ? 'stacked' : 'two columns', accessibility });
  } finally {
    await page.close();
  }
}

async function checkMotion(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  try {
    await page.goto(base + '/');
    const row = page.locator('.home-faq-item').first();
    await row.waitFor();
    const sample = () => row.evaluate(detail => new Promise(resolve => {
      const heights = [detail.offsetHeight];
      const start = performance.now();
      detail.querySelector('summary').click();
      function frame(now) {
        heights.push(detail.offsetHeight);
        if (now - start < 350) requestAnimationFrame(frame);
        else resolve(heights);
      }
      requestAnimationFrame(frame);
    }));
    const iconTransform = () => row.evaluate(node => getComputedStyle(node.querySelector('.home-faq-icon'), '::after').transform);
    const plus = await iconTransform();
    const expansion = await sample();
    const minus = await iconTransform();
    assert.notEqual(plus, minus);
    const collapse = await sample();
    assert.equal(await iconTransform(), plus);
    for (const heights of [expansion, collapse]) {
      const first = heights[0], last = heights.at(-1);
      assert.ok(heights.some(value => value > Math.min(first, last) && value < Math.max(first, last)), 'expected intermediate animation frames');
    }
    assert.ok(expansion.at(-1) > expansion[0] && collapse.at(-1) < collapse[0]);
    await page.locator('#motion-toggle').evaluate(button => button.click());
    await page.waitForFunction(() => document.documentElement.classList.contains('motion-off'));
    assert.equal(await row.evaluate(node => getComputedStyle(node, '::details-content').transitionDuration), '0s');
    assert.equal(await row.evaluate(node => getComputedStyle(node.querySelector('.home-faq-icon'), '::after').transitionDuration), '0s');
    await row.locator('summary').click();
    assert.equal(await row.getAttribute('open'), '');
    return { smoothExpansion: true, smoothCollapse: true, siteMotionToggle: true, systemReducedMotion: true };
  } finally {
    await page.close();
  }
}

async function recordInteraction(browser, dir) {
  const context = await browser.newContext({
    viewport: { width: 1240, height: 790 }, reducedMotion: 'no-preference',
    recordVideo: { dir: join(dir, 'raw-video'), size: { width: 1240, height: 790 } },
  });
  const page = await context.newPage();
  await page.goto(base + '/');
  const faq = page.locator('.home-faq');
  await faq.waitFor();
  await page.evaluate(() => {
    const faq = document.querySelector('.home-faq');
    scrollTo({ top: faq.offsetTop - 75, behavior: 'instant' });
  });
  await page.waitForTimeout(750);
  const questions = faq.locator('summary');
  await questions.nth(0).click();
  await page.waitForTimeout(1100);
  await questions.nth(1).click();
  await page.waitForTimeout(1100);
  await questions.nth(1).click();
  await page.waitForTimeout(800);
  const video = page.video();
  await context.close();
  await video.saveAs(join(dir, 'faq-interaction.webm'));
}

(async () => {
  if (evidence) mkdirSync(evidence, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    for (const width of [1440, 768, 390, 320]) for (const language of ['en', 'es']) {
      await checkLayout(browser, width, language);
    }
    const motion = await checkMotion(browser);
    if (evidence && process.env.OAKTOWN_FAQ_RECORD === '1') await recordInteraction(browser, evidence);
    if (evidence) writeFileSync(join(evidence, 'faq-browser.json'), JSON.stringify({ base, layouts: reports, motion }, null, 2) + '\n');
    console.log(`PASS: ${reports.length} EN/ES layouts, five approved answers, keyboard and route history, progressive animation and motion preferences, ${reports.flatMap(report => report.accessibility).length} axe scans.`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
