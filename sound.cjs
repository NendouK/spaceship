// Verify real clip playback from the offline build in a fresh Chrome context.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

async function checkSound(browser) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  page.setDefaultTimeout(7000);
  await page.context().setOffline(true);
  await page.addInitScript(() => {
    // Keep the original Web Audio graph, decoding and playback intact.
    window.playedClips = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      const result = start.apply(this, args);
      const buffer = this.buffer;
      window.playedClips.push({
        duration: buffer?.duration,
        audible: buffer?.getChannelData(0).some(sample => Math.abs(sample) > 0.0001)
      });
      return result;
    };
  });
  const sound = page.locator('#sound');
  const checkButton = async (enabled, label) => {
    assert.ok(await sound.isVisible());
    assert.equal(await sound.getAttribute('aria-pressed'), String(enabled));
    assert.equal(await sound.getAttribute('aria-label'), label);
  };
  const count = () => page.evaluate(() => window.playedClips.length);
  const launchWithSound = async () => {
    const before = await count();
    await page.click('#start');
    await page.waitForSelector('#flight:not([hidden])');
    await page.waitForFunction(n => window.playedClips.length > n, before);
    const clip = await page.evaluate(n => window.playedClips[n], before);
    assert.ok(clip.duration > 0 && clip.audible, 'Launch should play a non-silent audio buffer');
  };

  await page.goto(pathToFileURL(path.resolve(__dirname, '../dist/Rymdfärd.html')).href);
  await page.click('#languageChoices button[lang=sv]');
  await checkButton(true, 'Stäng av ljud');
  await launchWithSound();
  await sound.click();
  await checkButton(false, 'Slå på ljud');
  await page.click('#language');
  await page.click('#panel button[lang=en]');
  await checkButton(false, 'Enable sound');

  await page.reload();
  await checkButton(false, 'Enable sound');
  await page.click('#start');
  await page.waitForSelector('#answer:enabled');
  await page.fill('#answer', 'Ramen');
  await page.press('#answer', 'Enter');
  await page.waitForSelector('#next:enabled');
  assert.equal(await count(), 0, 'Muted launch and scoring must not start any clips');

  await sound.click();
  await checkButton(true, 'Mute sound');
  await page.reload();
  await checkButton(true, 'Mute sound');
  await launchWithSound();
  assert.deepEqual(errors, []);
  console.log('Offline playback, localized sound controls and mute persistence passed.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try { await checkSound(browser); } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
