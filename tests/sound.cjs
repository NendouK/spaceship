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
  await page.clock.install({ time: new Date('2026-12-24T11:00:00Z') });
  await page.clock.pauseAt(new Date('2026-12-24T11:00:01Z'));
  const advance = ms => page.clock.fastForward(ms);
  await page.addInitScript(() => {
    // Keep the original Web Audio graph, decoding and playback intact.
    window.playedClips = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      const result = start.apply(this, args);
      const buffer = this.buffer;
      const [, offset = 0, duration = buffer.duration] = args;
      const samples = buffer.getChannelData(0).subarray(
        Math.round(offset * buffer.sampleRate),
        Math.round((offset + duration) * buffer.sampleRate)
      );
      window.playedClips.push({
        duration: duration / this.playbackRate.value,
        audible: samples.some(sample => Math.abs(sample) > 0.01)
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
  const expectCue = async (label, action) => {
    const before = await count();
    await action();
    await page.waitForFunction(n => window.playedClips.length > n, before);
    const clips = await page.evaluate(n => window.playedClips.slice(n), before);
    assert.equal(clips.length, 1, label + ' should play exactly once');
    assert.ok(clips[0].duration > 0 && clips[0].duration < 1 && clips[0].audible,
      label + ' should play a short, audible clip');
  };
  const launch = async () => {
    await page.click('#start');
    await page.waitForSelector('#flight:not([hidden])');
  };
  const submit = async answer => {
    await page.fill('#answer', answer);
    await page.press('#answer', 'Enter');
    await advance(250);
  };
  const countdown = async muted => {
    let expected = await count();
    await advance(3100);
    assert.equal(await count(), expected, 'The preview must end silently');
    await advance(18000);
    assert.equal(await count(), expected, 'There should be no warnings before six seconds');
    for (const [seconds, ms] of [[6, 1000], [3, 2500]]) {
      if (muted) await advance(ms);
      else {
        await expectCue(seconds + 's warning', () => advance(ms));
        expected++;
      }
      assert.equal(await page.textContent('#seconds'), String(seconds));
      await advance(500);
      assert.equal(await count(), expected, 'No repeated or muted warnings');
    }
  };

  await page.goto(pathToFileURL(path.resolve(__dirname, '../dist/Rymdfärd.html')).href);
  await page.click('#languageChoices button[lang=sv]');
  await checkButton(true, 'Stäng av ljud');
  await expectCue('Launch', launch);
  await countdown(false);
  await expectCue('Time out', async () => { await advance(2500); await advance(50); });
  assert.ok(await page.isVisible('#outcome'));
  await sound.click();
  await checkButton(false, 'Slå på ljud');
  await page.click('#language');
  await page.click('#panel button[lang=en]');
  await checkButton(false, 'Enable sound');

  await page.reload();
  await checkButton(false, 'Enable sound');
  await launch();
  await countdown(true);
  await submit('Ramen');
  await advance(12000);
  assert.equal(await page.textContent('#height'), '10 km');
  assert.equal(await count(), 0, 'Muted launch, countdown and scoring must not start any clips');

  await sound.click();
  await checkButton(true, 'Mute sound');
  await page.reload();
  await checkButton(true, 'Mute sound');
  await expectCue('Launch after unmuting', launch);
  await advance(3100);
  await expectCue('Rejected answer', () => submit('not a noodle dish'));
  assert.ok(await page.isVisible('#feedback.wrong'));
  await expectCue('Regular score', () => submit('Ramen'));
  await advance(12000);
  assert.equal(await page.textContent('#height'), '10 km');
  await expectCue('Next question', () => page.click('#next'));
  await advance(3100);
  await expectCue('Supernova', () => submit('Tapanuli orangutan'));
  assert.equal(await page.textContent('#level'), 'Supernova');
  assert.deepEqual(errors, []);
  console.log('Offline playback, warnings, answer effects and mute persistence passed.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try { await checkSound(browser); } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
