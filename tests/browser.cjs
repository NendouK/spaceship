const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');

async function check(browser) {
  const page = await browser.newPage({ viewport: {width: 1363, height: 936} });
  const errors = [];
  page.on('pageerror', e => { console.error(e); errors.push(e); });
  const capture = name => page.screenshot({path: path.join(os.tmpdir(), 'rymd-' + name + '.png')});
  await page.addInitScript(() => {
    // Test the share button without replacing the user's clipboard.
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copiedText = text; } }
    });
  });
  await page.clock.install();
  await page.goto('http://127.0.0.1:5173/');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await capture('welcome');
  await page.setViewportSize({width: 360, height: 740});
  await page.waitForTimeout(200);
  await capture('welcome-mobile');
  await page.click('#languageChoices button[lang=sv]');
  await page.setViewportSize({width: 1363, height: 936});
  await page.waitForTimeout(200);
  await capture('home');
  await page.setViewportSize({width: 1280, height: 720});
  await page.waitForTimeout(200);
  await capture('wide');
  await page.setViewportSize({width: 390, height: 844});
  await page.waitForTimeout(200);
  await capture('phone');
  await page.click('[data-panel="settings"]');
  await page.getByLabel('Färgblindhetsläge').check();
  await capture('settings');
  await page.keyboard.press('Escape');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--p60').trim()), '#FF7BAC');
  await page.click('#start');
  await page.waitForSelector('#flight:not([hidden])');
  await page.waitForTimeout(3200);
  assert.equal(await page.locator('#answer:focus').count(), 1);
  await capture('first');
  await page.click('[data-panel="navigation"]');
  await page.clock.fastForward(4000);
  assert.ok(Number(await page.textContent('#seconds')) <= 21);
  await page.keyboard.press('Escape');
  await page.waitForSelector('#answer:focus');
  for (const [i, value] of ['Ramen','Bonobo','', 'Sahlab', 'Gewürztraminer','Zounds','Guinea-Bissau'].entries()) {
    if (i) await page.clock.fastForward(3200);
    if (i === 1) {
      await page.setViewportSize({width: 1280, height: 720});
      await page.waitForTimeout(770);
      await capture('second');
    }
    if (value) {
      await page.fill('#answer', value);
      await page.keyboard.press('Enter');
    } else await page.clock.fastForward(25000);
    await page.waitForSelector('#outcome:not([hidden])');
    if (i === 3) {
      await page.waitForTimeout(2300);
      await capture('gold');
    }
    await page.clock.fastForward(8000);
    await page.click('#next');
  }
  await page.waitForTimeout(1400);
  await capture('log');
  await page.click('#copy');
  assert.equal(await page.evaluate(() => window.copiedText), 'Rymdfärd · Dagens uppskjutning · #161\n345/700 poäng\n⬜🟦⬛🟨🟥🟥🟪');
  await page.setViewportSize({width: 360, height: 740});
  await page.locator('summary').nth(3).click();
  await page.waitForSelector('.answers');
  await capture('answers');
  await page.locator('summary').nth(3).click();
  await page.click('#again');
  await page.waitForTimeout(860);
  await capture('preview');
  await page.setViewportSize({width: 320, height: 568});
  await page.click('[data-panel="navigation"]');
  await page.getByRole('button', {name:'Dagens uppskjutning'}).click();
  await page.getByRole('button', {name:'Till startskärmen'}).click();
  await page.waitForTimeout(210);
  await capture('small');
  await page.setViewportSize({width: 844, height: 390});
  await page.waitForTimeout(200);
  await capture('landscape');
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try { await check(browser); } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
