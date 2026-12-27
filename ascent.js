// Plan in milliseconds and kilometres. Markers are in ascending altitude order.
export function planAscent(from, to, markers, compact = false) {
  if (from === to) return { duration: 0, at: () => from };

  const gap = compact ? 1400 : 870;
  const knots = [{ km: from, time: 0, speed: 0 }];
  let previousSpeed = 0;

  function add(km, isMarker) {
    const last = knots.at(-1);
    const distance = km - last.km;
    // Reserve reading time between labels. Ease in and out on the outer legs.
    const minimum = isMarker && last.time > 0 ? gap : 300 * Math.sqrt(distance);
    const ms = Math.max(minimum, 50 * distance);
    const speed = distance / ms;
    // The harmonic mean gives both adjoining cubics the same positive slope
    // and limits it to twice the slower speed, preventing overshoot.
    last.speed = 2 * previousSpeed * speed / (previousSpeed + speed);
    knots.push({ km, time: last.time + ms, speed: 0 });
    previousSpeed = speed;
  }

  for (const { km } of markers) {
    if (km > from && km <= to) add(km, true);
  }
  if (knots.at(-1).km < to) add(to, false);

  // Stretch the whole curve for short flights, preserving relative timing.
  const span = knots.at(-1).time;
  const duration = Math.ceil(Math.max(span, 1250 + 40 * (to - from)));

  function at(elapsedMs) {
    if (elapsedMs <= 0) return from;
    if (elapsedMs >= duration) return to;
    const time = elapsedMs / duration * span;
    const index = knots.findIndex(k => k.time >= time);
    const a = knots[index - 1], b = knots[index];
    const dt = b.time - a.time;
    const u = (time - a.time) / dt;
    // Cubic Hermite interpolation with zero launch and arrival velocities.
    return a.km + (b.km - a.km) * u * u * (3 - 2 * u)
      + dt * u * (1 - u) * ((1 - u) * a.speed - u * b.speed);
  }
  return { duration, at };
}
