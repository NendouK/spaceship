// Start the app on port 5173, then run with Node and Playwright installed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const questions = require('../data/questions.json');

async function play(browser, perfect) {
  const page = await browser.newPage({ viewport: { width: 1363, height: 936 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  page.setDefaultTimeout(4000);
  const advance = ms => page.clock.fastForward(ms);
  const field = page.locator('#answer');
  const text = selector => page.locator(selector).textContent();
  const submit = async () => {
    await page.keyboard.press('Enter');
    await advance(200);
  };
  await page.clock.install({ time: new Date('2026-12-24T11:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-24T11:00:01Z'));
  const url = perfect ? pathToFileURL(path.resolve(__dirname, '../dist/Rymdfärd.html')).href : 'http://127.0.0.1:5173/';
  if (perfect) await page.context().setOffline(true);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.click('#languageChoices button[lang=sv]');
  await page.evaluate(() => {
    window.passed = [];
    new MutationObserver(changes => {
      for (const change of changes) for (const marker of change.addedNodes) {
        window.passed.push(marker.querySelector('b').textContent);
      }
    }).observe(document.querySelector('#passages'), { childList: true });
  });
  assert.match(await text('#modeTitle'), /dagens uppskjutning/i);
  if (!perfect) await page.click('#mode');
  await page.click('#start');
  await page.waitForSelector('#flight:not([hidden])');

  const inputs = perfect
    ? questions.map(q => q.answers.find(a => a.points === 100).name)
    : ['Ramen', 'bonoboo', '', 'salep', 'gewurztraminer', 'Zounds!', 'Guinea-Bissau'];
  for (const [i, input] of inputs.entries()) {
    await advance(2900);
    assert.ok(await field.isDisabled(), 'Input must stay disabled during the preview');
    await advance(200);
    assert.ok(await page.locator('#answer:focus').count());
    assert.equal(await text('#seconds'), '25');
    assert.ok(await page.isDisabled('#send'));
    if (!perfect && i === 1) {
      await field.fill('panda');
      await submit();
      assert.equal(await field.inputValue(), 'panda');
      assert.ok((await text('#feedback')).trim());
    }
    await field.fill(input);
    if (!perfect && (i === 2 || i === 4)) {
      await advance(19000);
      assert.equal(Number(await text('#seconds')), 6);
      assert.equal(await page.locator('#clock').evaluate(el => getComputedStyle(el).color), 'rgb(77, 227, 255)');
      await advance(3000);
      assert.equal(Number(await text('#seconds')), 3);
      assert.equal(await page.locator('#clock').evaluate(el => getComputedStyle(el).color), 'rgb(255, 93, 143)');
      await advance(3100);
    } else if (!perfect && i === 5) {
      await page.click('#send');
    } else {
      await submit();
      if (!perfect && (i === 1 || i === 3)) {
        assert.match(await text('#feedback'), i === 1 ? /bonobo/i : /sahlab/i);
        assert.ok(await field.isEnabled());
        await submit();
      }
    }
    await advance(250);
    await advance(7200);
    assert.ok(await page.isVisible('#outcome'));
    const height = perfect ? (i + 1) * 100 : [10, 40, 40, 140, 200, 260, 345][i];
    assert.equal(Number((await text('#height')).match(/\d+/)[0]), height);
    assert.equal(await page.locator('#app.gold').count(), Number(perfect || i >= 3));
    if (perfect || i === 3) assert.ok((await text('#fact')).trim());
    if (!perfect && i === 4) assert.match(await text('#recorded'), /gewürztraminer/i);
    if (i === 6) assert.match(await text('#next'), /gå i omlopp/i);
    await page.click('#next');
  }
  assert.ok(await page.isVisible('#log'));
  assert.match(await text('#logMode'), perfect ? /dagens/i : /obegränsat/i);
  assert.equal(await text('#grade'), perfect ? 'Supernova' : 'Komet');
  assert.match(await text('#logKm'), perfect ? /700/ : /345/);
  const passed = await page.evaluate(() => window.passed);
  assert.equal(passed.length, perfect ? 21 : 13);
  assert.equal(passed[3], '33,2 km');
  assert.equal(passed.at(-1), perfect ? '700 km' : '300 km');
  const reviews = page.locator('#review details');
  assert.equal(await reviews.count(), 7);
  for (const i of [0, 3]) {
    await reviews.nth(i).locator('summary').click();
    assert.equal(await page.locator('#review details[open]').count(), 1);
    assert.ok(await reviews.nth(i).evaluate(el => el.open));
  }
  assert.deepEqual(errors, []);
  console.log(await text('#logMode'), await text('#logKm'), await text('#grade'));
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await play(browser, false);
    await play(browser, true);
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
