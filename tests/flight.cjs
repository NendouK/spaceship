// Start the local app on port 5173 before running this test.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function checkFlight(browser) {
  const page = await browser.newPage({ viewport: { width: 1363, height: 936 }, reducedMotion: 'no-preference' });
  page.setDefaultTimeout(5000);
  const advance = ms => page.clock.fastForward(ms);
  const sample = () => page.evaluate(() => {
    const craft = document.querySelector('#craft').getBoundingClientRect();
    return {
      x: craft.left + craft.width / 2, y: craft.top + craft.height / 2,
      clearance: craft.top - document.querySelector('#outcome').getBoundingClientRect().bottom,
      altitude: parseInt(document.querySelector('#height').textContent, 10),
      moving: !!document.querySelector('#app.moving')
    };
  });
  await page.clock.install({ time: new Date('2026-12-24T11:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-24T11:00:01Z'));
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.click('#languageChoices button[lang=sv]');
  const pad = await sample();
  await page.evaluate(() => {
    window.passed = [];
    new MutationObserver(changes => {
      for (const change of changes) for (const node of change.addedNodes) {
        window.passed.push(Number(node.dataset.km));
      }
    }).observe(document.querySelector('#passages'), { childList: true });
  });
  await page.click('#start');
  await page.waitForSelector('#flight:not([hidden])');
  await advance(3100);
  await page.fill('#answer', 'Khao soi');
  await page.press('#answer', 'Enter');
  await advance(150); // The answer check completes and the ascent begins.
  await page.waitForSelector('#app.moving #outcome');
  // CSS entry transitions run on a different clock from the simulated flight.
  await page.locator('#outcome').evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
  const samples = [];
  for (const step of [1000, 1000, 2000]) {
    await advance(step);
    const position = await sample();
    assert.ok(position.moving && position.altitude < 100);
    assert.ok(position.altitude > (samples.at(-1)?.altitude ?? 0), 'Altitude should increase');
    assert.ok(position.clearance >= 0, 'Rocket must stay below the result card');
    samples.push(position);
  }
  const span = values => Math.max(...values) - Math.min(...values);
  assert.ok(span(samples.map(p => p.x)) > 1, 'Expected some lateral drift');
  assert.ok(span(samples.map(p => p.y)) > 2, 'Expected vertical movement');
  await advance(3300);
  const end = await sample();
  assert.equal(end.altitude, 100);
  assert.equal(end.moving, false);
  assert.deepEqual(await page.evaluate(() => window.passed), [2, 10, 20, 33.2, 50, 70, 82, 100]);

  await page.click('[data-panel="navigation"]');
  await page.getByRole('button', { name: 'Dagens uppskjutning' }).click();
  await page.getByRole('button', { name: 'Till startskärmen' }).click();
  await page.waitForSelector('#home:not([hidden])');
  await page.locator('#craft').evaluate(el => Promise.all(el.getAnimations()
    .filter(a => a instanceof CSSTransition).map(a => a.finished)));
  const reset = await sample();
  assert.equal(reset.moving, false);
  assert.equal(reset.altitude, 0);
  assert.equal(await page.locator('#passages .marker').count(), 0);
  assert.ok(Math.hypot(reset.x - pad.x, reset.y - pad.y) < 2, 'Rocket should return to the pad');
  console.log('Rocket motion, card clearance, altitude markers and reset passed.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try { await checkFlight(browser); } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
