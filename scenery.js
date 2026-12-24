// The launch site is drawn on a 320-row pixel grid. Only redraw it on resize.
function randomSource(seed) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}

function painter(canvas, w, h) {
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = randomSource(255);
  const rect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  };
  function line(x, y, endX, endY, color) {
    const n = Math.ceil(Math.max(Math.abs(endX - x), Math.abs(endY - y)));
    for (let i = 0; i <= n; i++) {
      rect(x + (endX - x) * i / n, y + (endY - y) * i / n, 1, 1, color);
    }
  }
  function glow(x, y, size, color) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, size);
    light.addColorStop(0, color);
    light.addColorStop(1, color.slice(0, 7) + '00');
    rect(x - size, y - size, size * 2, size * 2, light);
  }
  return { ctx, w, h, rect, rand, line, glow };
}

function space({ w, h, rect, rand, glow }) {
  const colors = ['#7D93B8','#4DE3FF','#c9deff','#739bfb','#FF5D8F','#E8F1FF'];
  for (let i = 0; i < w * h / 315; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const c = colors[Math.floor(rand() * colors.length)];
    const bright = rand();
    if (bright > .974) {
      const r = bright > .993 ? 4 : 2;
      glow(x, y, r * 2, c + '70');
      rect(x - r, y, 2 * r + 1, 1, c);
      rect(x, y - r, 1, 2 * r + 1, c);
      rect(x, y, 1, 1, '#fff');
    } else {
      const s = bright > .85 ? 2 : 1;
      rect(x, y, s, s, c + (bright < .25 ? '60' : bright < .7 ? 'aa' : 'ff'));
    }
  }
}

function planet({rect, glow}) {
  const light = ['#ffabc9', '#ec76ac', '#b26ece', '#7f64c2', '#4e4ea1', '#313975', '#192557'];
  const tilt = -.39;
  const point = (x, y, c) => rect(36 + x * Math.cos(tilt) - y * Math.sin(tilt),
    21 + y * Math.cos(tilt) + x * Math.sin(tilt), 1, 1, c);
  function ring(side) {
    for (let a = 0; a < Math.PI; a += .018) {
      for (let r = 22; r <= 36; r += .6) {
        if (r > 30 && r < 34) continue;
        const col = r < 25 ? '#7a64b9' : r < 28 ? '#d482b3' : r < 30 ? '#ffb2b9' : '#775dba';
        point(Math.cos(a) * r, side * Math.sin(a) * r * .19, col);
      }
    }
  }
  glow(36, 21, 21, '#7667ff60');
  ring(-1);
  for (let y = -17; y <= 17; y++) {
    for (let x = -17; x <= 17; x++) {
      const r = Math.hypot(x, y);
      if (r > 17) continue;
      const lat = Math.round(y * Math.cos(tilt) - x * Math.sin(tilt) - 3 * Math.sqrt(1 - (r / 17) ** 2));
      const bands = [-12, -9, -8, -3, 0, 1, 2, 8, 11].includes(lat) ? 1 : 0;
      const shade = Math.hypot(x + 13, y + 10);
      const i = r > 16 && shade < 18 ? 0 : Math.min(6, Math.floor(shade / 5.2) + bands);
      rect(36 + x, 21 + y, 1, 1, light[i]);
    }
  }
  ring(1);
}

function atmosphere({ ctx, rect, w, h }) {
  // The curve is shallow in the middle even on a narrow phone.
  for (let x = 0; x < w; x++) {
    const drop = Math.pow(2 * x / w - 1, 2) * Math.min(.108 * h, w * .09);
    const horizon = Math.round(h * .51 + drop);
    const g = ctx.createLinearGradient(0, horizon - h * .28, 0, horizon + h * .29);
    for (const [stop, color] of [
      [0, '#0f3cb800'], [.28, '#1456d341'], [.405, '#1171d991'], [.46, '#14a9ffce'],
      [.489, '#4DE3FF'], [.493, '#E8F1FF'], [.496, '#85f7ff'], [.51, '#4DE3FF'],
      [.535, '#19c9fa'], [.61, '#138ee4'], [.72, '#2460c9'], [.87, '#665cca'], [1, '#ff81a5']
    ]) g.addColorStop(stop, color);
    rect(x, 0, 1, h, g);
  }
}

function clouds({ rect, w, rand }) {
  // Stacked lobes with offset shadow banks and stepped, sunlit rims.
  const banks = [
    ['#b2efff','#7aceff','#55a7f1','#4380dc','#4270c5'],
    ['#dcc5ff','#b9acff','#9185eb','#6662c8','#474ab0'],
    ['#ffaac9','#e58acc','#a664c1','#674ea6','#3a3b8c'],
    ['#a398f4','#7064cc','#4f4aa0','#2c367c','#1d2b63']
  ];
  function cloud(cx, bottom, size, colors) {
    size *= Math.max(.62, Math.min(1, w / 240));
    const puffs = [];
    for (let i = -4; i <= 4; i++) {
      const r = size * (.5 + rand() * .52) * (1 - .16 * Math.abs(i));
      puffs.push([cx + size * .39 * i, bottom - r * (.22 + rand() * .54), r]);
    }
    for (let layer = 0; layer < colors.length; layer++) {
      for (const [px, py, radius] of puffs) {
        const x = Math.round(px - layer * size * .061);
        const y = Math.round(py + [0, .08, .23, .42, .65][layer] * size);
        for (let j = -Math.ceil(radius); j <= radius; j++) {
          const dy = Math.sqrt(Math.max(0, radius ** 2 - j ** 2)) * .8;
          const top = Math.round(y - dy);
          if (top < bottom) rect(x + j, top, 1, bottom - top, colors[layer]);
        }
      }
    }
    for (let j = 0; j < size; j++) {
      rect(cx + (rand() - .5) * size * 4, bottom - rand() * size * .31,
        1 + rand() * 5, 1, colors[rand() > .5 ? 2 : 4]);
    }
  }
  for (let i = 0; i < w / 6; i++) {
    const x = rand() * w;
    const y = 172 + Math.abs(x / w - .5) * 62 + rand() * 26;
    rect(x, y, 2 + rand() * 8, 1, '#a0ebff80');
  }
  for (let i = 0; i < w / 37; i++) cloud(i * 41, 204 + rand() * 12, 9 + rand() * 11, banks[0]);
  for (const side of [0, 1]) {
    const at = ratio => side ? w * (1 - ratio) : w * ratio;
    cloud(at(.27), 206, 12, banks[0]);
    cloud(at(.156), 206, 23 + side * 4, banks[0]);
    cloud(at(.056), 203, 38 + side * 3, banks[1]);
    cloud(at(.205), 211, 21, banks[1]);
    cloud(at(.30), 218, 16, banks[1]);
    cloud(at(.01), 216, 32, banks[2]);
    cloud(at(.13), 218, 21 + side * 4, banks[2]);
    cloud(at(.232), 221, 12, banks[2]);
    cloud(at(.03), 225, 28, banks[3]);
  }
}

const ink = '#050A14';
const navy = '#101D33';
const edge = '#425881';
const ice = '#4DE3FF';
const rose = '#FF5D8F';

function mountains({ w, rect, rand }) {
  const layers = [['#383981', '#7357aa'], ['#1e2a62', '#404582'], ['#0c1937','#142855']];
  layers.forEach(([shade, lit], i) => {
    let jitter = 0;
    for (let x = 0; x < w; x++) {
      const d = Math.abs(x / w - .5);
      const wave = Math.sin(x / 14 + i * 6) * 3 + Math.sin(x / 8 + i * 4) * 2 + Math.sin(x / 27 + i) * 4;
      jitter = jitter * .88 + (rand() - .48) * 2.4;
      const y = Math.round(217 + i * 9 + wave - d * 22 + jitter);
      rect(x, y, 1, 247 - y, shade);
      if (i !== 2) rect(x, y, 1, rand() * 3 + Math.max(0, 3 * Math.sin(x / 9)), lit);
      if (i === 2 && rand() < .4) {
        const s = rand() * 12 * d;
        rect(x, y - s, 1, s + 2, shade);
        rect(x - 1, y - s / 2, 3, s / 2 + 2, shade);
      }
    }
  });
}

function beacon({rect, glow}, x, y) {
  glow(x + .5, y + .5, 6, '#ff296bcc');
  rect(x - 1, y, 3, 1, '#ff275c');
  rect(x, y - 1, 1, 2, '#ffbac2');
}

function base(p) {
  const { w, rect, line, rand, glow } = p;
  const mid = Math.floor(w / 2);
  // Remote spaceport, radio masts and dish.
  for (let i = 0; i < w / 4; i++) {
    const x = Math.floor(rand() * w);
    const y = Math.floor(227 + rand() * 12);
    rect(x, y, 5 + rand() * 15, 244 - y, navy);
    rect(x, y, 7, 1, edge);
    for (let j = 0; j < 5; j++) rect(x + j * 2, y + 2, 1, 1, rand() > .5 ? '#ef92b5' : '#579fd3');
  }
  for (const [x, y] of [[.088 * w, 185], [.12 * w, 200], [.8 * w, 200], [.945 * w, 180]]) {
    rect(x, y, 1, 240 - y, ink);
    for (let i = 1; i < 4; i++) {
      rect(x - i, y + 11 * i, 1 + i * 2, 2, navy);
      line(x, y + 6, x - i * 3, 242, navy);
      line(x, y + 6, x + i * 3, 242, navy);
    }
    beacon(p, x, y);
  }
  const d = Math.floor(w * .865);
  rect(d - 3, 216, 6, 25, ink);
  line(d, 210, d - 9, 232, ink);
  line(d, 210, d + 9, 232, ink);
  line(d - 14, 217, d - 10, 201, navy);
  line(d + 8, 201, d - 10, 201, navy);
  rect(d - 12, 200, 3, 3, ink);
  for (let i = -15; i <= 12; i++) {
    const y = 208 - i * .65;
    rect(d + i, y, 1, 2 + Math.sqrt(Math.max(0, 1 - (i / 15) ** 2)) * 12, ink);
    rect(d + i, y, 1, 1, '#8a83c0');
  }
  // Deck and the lights along the edge.
  rect(0, 242, w, 78, ink);
  for (let i = 0; i < w; i += 29) {
    rect(i, 238, 27, 11, navy);
    rect(i, 238, 27, 1, edge);
    rect(i, 241, 26, 2, ink);
    rect(i + 2, 241, 7, 1, ice);
    glow(i + 5, 241, 6, '#4de3ff60');
    rect(i, 247, 26, 1, '#2b3c5a');
  }
  for (let j = 0; j < 240; j++) {
    rect(rand() * w, 249 + rand() * 30, 2 + rand() * 20, 1, '#101D3370');
  }
  for (let i = -3; i <= 3; i++) {
    line(mid + i * 52, 248, mid + i * 94, 298, navy);
    line(mid + i * 52, 250, mid + i * 94, 300, navy);
  }
  // Steel launch platform.
  rect(mid - 53, 242, 106, 13, ink);
  rect(mid - 46, 238, 92, 3, ink);
  rect(mid - 45, 237, 90, 1, '#a4b9de');
  rect(mid - 44, 239, 88, 1, edge);
  for (let j = -44; j < 44; j += 4) line(mid + j, 244, mid + j + 2, 242, '#ed9864');
  for (let j = -53; j <= 53; j += 16) {
    rect(mid + j, 246, 12, 4, navy);
    rect(mid + j, 246, 7, 1, edge);
  }
  for (const side of [-1, 1]) {
    const x = mid + side * 50;
    rect(x - 2, 232, 4, 15, ink);
    rect(x - 1, 233, 2, 2, rose);
    beacon(p, x, 232);
  }
}

function gantry(p) {
  const { w, rect, line } = p;
  const x = Math.floor(w / 2) - 42;
  // Service arms, cables, and antenna.
  rect(x + 8, 180, 26, 4, ink);
  rect(x + 10, 180, 21, 1, edge);
  line(x + 14, 192, x + 24, 183, ink);
  line(x + 13, 192, x + 23, 183, ink);
  rect(x + 10, 205, 24, 4, ink);
  rect(x + 10, 205, 24, 1, edge);
  for (let i = 0; i < 19; i++) rect(x + 14 + i, 208 + Math.sin(i / 5) * 7, 1, 2, '#253455');
  rect(x + 4, 154, 1, 19, ink);
  rect(x + 3, 161, 3, 10, navy);
  rect(x + 10, 162, 1, 9, ink);
  beacon(p, x + 4, 154);
  for (let j = 0; j <= 4; j++) {
    const y = 168 + j * 14;
    line(x + 1, y, x + 14, y + 14, ink);
    line(x + 2, y, x + 15, y + 14, navy);
    line(x + 1, y + 14, x + 14, y, ink);
    line(x + 2, y + 14, x + 15, y, ink);
    rect(x, y, 3, 14, ink);
    rect(x + 2, y, 1, 14, edge);
    rect(x + 13, y, 3, 14, ink);
    rect(x + 15, y, 1, 14, '#7D93B8');
    rect(x + 4, y, 2, 14, '#364873');
    rect(x - 2, y, 20, 4, ink);
    rect(x - 1, y, 18, 1, '#677aa0');
    rect(x - 1, y + 2, 10, 1, '#883354');
    rect(x + 12, y + 2, 3, 1, rose);
    if (j === 0 || j === 3) {
      rect(x, y + 4, 11, 6, navy);
      rect(x + 1, y + 5, 9, 2, edge);
      rect(x + 4, y + 5, 2, 1, ice);
      rect(x + 8, y + 5, 2, 1, ice);
    }
  }
}

export function drawScene() {
  const scene = document.querySelector('#scene');
  const canvas = id => scene.querySelector('#' + id);
  planet(painter(canvas('planet'), 72, 42));
  const resize = () => {
    const w = Math.round(160 * scene.clientWidth / scene.clientHeight) * 2;
    const stars = painter(canvas('stars'), w * 2, 1280);
    space({...stars, h: 640});
    stars.ctx.drawImage(stars.ctx.canvas, 0, 0, w * 2, 640, 0, 640, w * 2, 640);
    atmosphere(painter(canvas('arc'), w * 2, 640));
    const surface = painter(canvas('surface'), w, 320);
    clouds(surface);
    mountains(surface);
    base(surface);
    gantry(surface);
  };
  new ResizeObserver(resize).observe(scene);
}
