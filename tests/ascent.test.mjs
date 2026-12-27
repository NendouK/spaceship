import test from 'node:test';
import assert from 'node:assert/strict';
import { planAscent } from '../ascent.js';
import { markers } from '../game.js';

test('A miss stays put, while a short flight without markers still eases in and out', () => {
  const miss = planAscent(40, 40, markers);
  assert.equal(miss.duration, 0);
  for (const ms of [-1, 0, 1000]) assert.equal(miss.at(ms), 40);

  const { at, duration } = planAscent(310, 320, markers);
  assert.ok(duration >= 1650);
  assert.equal(at(duration / 2), 315);
  assert.ok(at(duration / 4) < 312.5);
  assert.ok(at(3 * duration / 4) > 317.5);
});

// Find each crossing from observable motion, independently of the knot timings.
function crossing({ at, duration }, km) {
  let low = 0, high = duration;
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (at(mid) < km) low = mid;
    else high = mid;
  }
  return high;
}

for (const compact of [false, true]) {
  test(`All scoring flights stay smooth and respect label timing on ${compact ? 'compact' : 'desktop'} screens`, () => {
    const gap = compact ? 1400 : 870;
    const limit = compact ? 11600 : 7150;
    const dt = 0.05;
    for (const points of [10, 15, 30, 60, 85, 100]) {
      for (let from = 0; from <= 700 - points; from++) {
        const to = from + points;
        const plan = planAscent(from, to, markers, compact);
        const { duration, at } = plan;
        assert.ok(duration >= 1650 && duration < limit);
        assert.equal(at(-1), from);
        assert.equal(at(0), from);
        assert.equal(at(duration), to);
        assert.equal(at(duration + 1), to);
        assert.ok((at(dt) - from) / dt < 1e-5);
        assert.ok((to - at(duration - dt)) / dt < 1e-5);
        let previous = from;
        for (let t = 16; t < duration; t += 16) {
          const height = at(t);
          assert.ok(height > previous && height < to);
          previous = height;
        }

        let last = -Infinity;
        for (const { km } of markers) {
          if (km <= from || km > to) continue;
          const t = km === to ? duration : crossing(plan, km);
          assert.ok(t - last >= gap - 1e-5);
          last = t;
          if (km === to) continue;
          const left = (at(t) - at(t - dt)) / dt;
          const right = (at(t + dt) - at(t)) / dt;
          assert.ok(left > 0 && right > 0);
          assert.ok(Math.abs(left - right) < 1e-5);
        }
      }
    }
  });
}
