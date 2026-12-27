// Run with the local server on port 5173. No system clipboard access is needed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function checkLanguage(browser) {
  const page = await browser.newPage({ viewport: { width: 1363, height: 936 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  page.setDefaultTimeout(5000);
  const text = selector => page.locator(selector).textContent();
  const lang = () => page.locator('html').getAttribute('lang');
  const checkLogo = async name => {
    assert.equal(await text('h1'), name.toUpperCase());
    assert.equal(await page.getAttribute('h1', 'aria-label'), name);
    assert.equal(await page.locator('h1 span').count(), name.length);
    assert.ok((await page.title()).startsWith(name + ' · '));
  };
  const advance = ms => page.clock.fastForward(ms);
  const changeLanguage = async code => {
    await page.click('#language');
    await page.click('#panel button[lang=' + code + ']');
    if (await page.isVisible('#panel')) await page.keyboard.press('Escape');
    assert.equal(await lang(), code);
    await checkLogo(code === 'en' ? 'Spaceship' : 'Rymdfärd');
  };
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copiedText = text; } }
    });
  });
  await page.clock.install({ time: new Date('2026-12-24T11:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-24T11:00:01Z'));
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  const picker = page.locator('#languageChoices');
  assert.ok(await picker.getByRole('button', { name: 'Svenska' }).isVisible());
  assert.ok(await picker.getByRole('button', { name: 'English' }).isVisible());
  assert.ok(await page.isHidden('#start'));
  await picker.locator('button[lang=en]').click();
  await checkLogo('Spaceship');
  assert.equal(await lang(), 'en');
  await page.reload({ waitUntil: 'networkidle' });
  await checkLogo('Spaceship');
  assert.equal(await lang(), 'en');
  assert.ok(await picker.isHidden());
  assert.match(await text('#modeTitle'), /daily|today/i);
  await page.evaluate(() => {
    window.heights = [];
    new MutationObserver(changes => {
      for (const change of changes) for (const marker of change.addedNodes) {
        window.heights.push(marker.querySelector('b').textContent);
      }
    }).observe(document.querySelector('#passages'), { childList: true });
  });
  await page.click('#start');
  await page.waitForSelector('#flight:not([hidden])');
  const rounds = [
    [/noodle/i, 'Noodle soup', 10],
    [/ape/i, 'Human', 25],
    [/character/i, 'Professor Calculus', 125],
    [/drink|beverage/i, 'Coffee', 135],
    [/wine|grape/i, 'Chardonnay', 145],
    [/exclamation|interjection/i, 'Eureka', 245],
    [/coast|sea|ocean/i, 'Sweden', 255],
  ];
  for (const [i, [topic, answer, height]] of rounds.entries()) {
    await advance(3100);
    assert.match(await text('#question'), topic);
    await page.fill('#answer', answer);
    if (i === 1) {
      // Changing languages during a timed question must preserve the ongoing flight.
      await advance(4000);
      await changeLanguage('sv');
      assert.match(await text('#question'), /människoapa/i);
      assert.equal(await text('#height'), '10 km');
      await changeLanguage('en');
      assert.match(await text('#question'), topic);
      assert.equal(await page.inputValue('#answer'), answer);
      assert.equal(await text('#seconds'), '21');
    }
    await page.press('#answer', 'Enter');
    await advance(250);
    await advance(12000);
    assert.equal(await text('#height'), height + ' km');
    if (i === 2) assert.match(await text('#fact'), /sunflower/i);
    if (i === 5) assert.equal(await text('#recorded'), 'Eureka');
    await page.click('#next');
  }
  assert.ok((await page.evaluate(() => window.heights)).includes('33.2 km'));
  assert.match(await text('#logTitle'), /flight\s*log/i);
  assert.equal(await text('#grade'), 'Comet');
  assert.equal(await text('#logKm'), '255 km');
  const rows = await page.locator('#review summary').allTextContents();
  assert.equal(rows.length, 7);
  assert.match(rows[0], /noodle soup/i);
  assert.match(rows[1], /human/i);
  assert.match(rows[6], /sweden/i);
  await page.locator('#review summary').last().click();
  assert.match(await text('#review .chosen'), /sweden/i);
  await page.click('#copy');
  const share = await page.evaluate(() => window.copiedText);
  assert.match(share, /^Spaceship · /);
  assert.match(share, /daily|today/i);
  assert.match(share, /255\/700 points\n⬜🟧🟨⬜⬜🟨⬜/);
  assert.doesNotMatch(share, /sweden|noodle|coffee|human/i);
  await changeLanguage('sv');
  await page.waitForSelector('#review .chosen');
  assert.match(await text('#review .chosen'), /Sverige/);
  assert.equal(await text('#grade'), 'Komet');
  assert.deepEqual(errors, []);
  console.log('English selection, saved language, live switching, flight log and sharing passed.');
}

async function checkOffline(browser) {
  const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
  page.setDefaultTimeout(5000);
  await page.context().setOffline(true);
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage unavailable', 'SecurityError'); }
  }));
  await page.goto(pathToFileURL(path.resolve(__dirname, '../dist/Rymdfärd.html')).href);
  await page.keyboard.press('Escape');
  await page.keyboard.press('Enter');
  assert.ok(await page.isVisible('#languageChoices'));
  await page.click('#languageChoices button[lang=en]');
  assert.equal(await page.textContent('h1'), 'SPACESHIP');
  assert.ok(await page.locator('h1 span').evaluateAll(letters => letters.every(letter => {
    const box = letter.getBoundingClientRect();
    return box.left >= 0 && box.right <= innerWidth;
  })));
  await page.click('#start');
  await page.waitForSelector('#answer:enabled');
  assert.match(await page.textContent('#question'), /noodle/i);
  await page.fill('#answer', 'noodle soupp');
  await page.press('#answer', 'Enter');
  await page.waitForSelector('#feedback.suggest');
  assert.match(await page.textContent('#feedback'), /Did you mean Noodle soup/);
  await page.press('#answer', 'Enter');
  await page.waitForSelector('#next:enabled');
  assert.equal(await page.textContent('#recorded'), 'Noodle soup');
  await page.reload();
  assert.ok(await page.isVisible('#languageChoices'));
  console.log('Offline English, keyboard, spelling suggestions and blocked storage passed.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await checkLanguage(browser);
    await checkOffline(browser);
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
