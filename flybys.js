// All dimensions are native pixels. The caller scales and moves the canvas.
const ink = '#050A14', navy = '#101D33', shadow = '#293862', steel = '#425881';
const gray = '#7D93B8', silver = '#b3d4fc', white = '#E8F1FF', cyan = '#4DE3FF';
const pink = '#FF5D8F', red = '#ad255b', gold = '#FFD166', copper = '#ed9864';

function plane({ box, line }) {
  // Two fading condensation trails and the far wing.
  for (let x = 0; x < 42; x++) {
    const color = x < 7 ? '#b3d4fc44' : x < 16 ? '#b3d4fc88' : '#e8f1ffcc';
    box(x, 12, 1, 1 + Number(x < 14), color);
    if (x > 5) box(x, 16, 1, 1, color);
  }
  for (let i = 0; i < 10; i++) {
    box(34 + i, 1 + i, 4 + Math.floor(i / 2), 1, steel);
    box(35 + i, 1 + i, 2 + Math.floor(i / 2), 1, silver);
    box(37 + i + Math.floor(i / 2), 1 + i, 1, 1, white);
    box(21 + Math.floor(i / 3), i, 4 + i, 1, red);
    box(22 + Math.floor(i / 3), i, 3 + i, 1, pink);
  }
  line(24, 6, 27, 4, white);
  box(25, 6, 4, 1, white);
  // Tapered hull, cockpit and cabin.
  for (let x = 20; x < 70; x++) {
    const top = 8 + Math.max(0, Math.round((31 - x) / 5), Math.round((x - 63) * .71));
    const bottom = 16 - Math.max(0, Math.round((39 - x) / 4), Math.round((x - 65) * .6));
    box(x, top, 1, bottom - top + 1, steel);
    box(x, top, 1, bottom - top - 1, white);
    box(x, bottom - 1, 1, 1, gray);
    if (x > 31 && x < 66) box(x, bottom - 2, 1, 1, cyan);
  }
  for (let x = 34; x <= 58; x += 3) box(x, 11, 1, 2, shadow);
  box(61, 10, 2, 2, navy);
  box(64, 10, 3, 2, navy);
  box(64, 10, 2, 1, cyan);
  line(19, 9, 29, 11, silver);
  line(20, 10, 28, 12, steel);
  // Turbofan and swept near wing.
  box(43, 16, 9, 4, navy);
  box(44, 16, 6, 3, pink);
  box(45, 16, 5, 1, white);
  box(51, 17, 1, 2, cyan);
  for (let i = 0; i < 11; i++) {
    const x = 42 - Math.round(i * 1.36);
    const span = 12 - Math.round(i * .83);
    box(x, 13 + i, span, 2, shadow);
    box(x, 13 + i, span - 1, 1, i < 9 ? silver : pink);
    box(x + span - 2, 13 + i, 2, 1, white);
  }
}

function balloon({ box, line }) {
  // A latex envelope narrows into a neck. The stripe follows its curvature.
  for (let y = 0; y < 36; y++) {
    const r = Math.round(y < 22
      ? Math.sqrt(16 ** 2 - (y - 16) ** 2)
      : 15 - (y - 22) ** 1.22 * .59);
    for (let x = -r; x <= r; x++) {
      const u = x / (r + 1);
      const shade = Math.hypot(u + .4, (y - 9) / 15);
      const band = y + Math.round(3 * u ** 2);
      let color = shade < .87 ? white : shade < 1.28 ? silver : shade < 1.56 ? gray : steel;
      if (band >= 18 && band <= 21) color = shade < 1.2 ? pink : red;
      if (x === r && y < 25) color = cyan;
      if (x === -r && y < 21) color = white;
      if (x === Math.round(r * .38) && y > 3 && y < 18) color = silver;
      box(x, y, 1, 1, color);
    }
  }
  line(-10, 10, -6, 6, '#fff');
  line(-10, 11, -5, 6, '#fff');
  box(-2, 34, 5, 2, red);
  box(-2, 34, 4, 1, pink);
  line(-1, 36, -4, 46, silver);
  line(1, 36, 4, 46, gray);
  box(-5, 46, 11, 8, navy);
  box(-4, 46, 9, 6, copper);
  box(-4, 46, 7, 5, gold);
  box(-3, 47, 5, 3, shadow);
  box(-2, 48, 3, 1, cyan);
  box(3, 48, 1, 1, pink);
  box(2, 54, 1, 4, silver);
}

// Blue photovoltaic cells share a thin bright frame and a dark busbar.
function panel({ box }, x, y, cols, rows) {
  box(x, y, cols * 5 + 2, rows * 4 + 2, shadow);
  box(x, y, cols * 5 + 1, rows * 4 + 1, '#729cfc');
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const bright = i + j === cols - 1;
      box(x + 1 + i * 5, y + 1 + j * 4, 4, 3, bright ? '#2474cc' : '#27448d');
      box(x + 1 + i * 5, y + 1 + j * 4, 4, 1, bright ? cyan : '#426ec6');
    }
  }
  box(x, y, cols * 5 + 1, 1, silver);
}

function satellite(p) {
  const { box, line } = p;
  box(-13, -1, 27, 3, steel);
  box(-13, -1, 27, 1, white);
  panel(p, -32, -6, 4, 3);
  panel(p, 11, -6, 4, 3);
  // Dish and feed point towards the upper left.
  line(-1, -6, -4, -11, gray);
  line(-2, -6, -5, -11, white);
  for (let i = -7; i <= 7; i++) {
    const y = -13 - Math.round(i / 2);
    const depth = 1 + Math.round((49 - i * i) / 11);
    box(i - 6, y, 1, depth, gray);
    box(i - 6, y, 1, Math.ceil(depth * .6), silver);
    box(i - 6, y, 1, 1, white);
  }
  line(-6, -13, -9, -18, white);
  box(-10, -19, 2, 2, pink);
  box(-8, -7, 17, 16, navy);
  box(-7, -7, 15, 14, '#a35c49');
  box(-7, -7, 11, 13, gold);
  // Facets on the gold insulation.
  for (let y = -6; y < 6; y++) {
    box(-6 + Math.abs(y), y, 5 - Math.floor(Math.abs(y) / 2), 1, copper);
    box(3 - Math.floor(Math.abs(y) / 2), y, 2, 1, '#ffe5a0');
  }
  box(-7, -7, 11, 1, white);
  box(-5, -4, 7, 6, navy);
  box(-4, -3, 5, 4, '#1671b6');
  box(-4, -3, 3, 2, cyan);
  box(6, -6, 1, 11, copper);
  box(-3, 8, 7, 3, steel);
  box(-2, 8, 4, 2, silver);
  line(1, 11, 1, 15, gray);
  box(1, 15, 1, 1, cyan);
}

function station({ box, line }) {
  // Truss, docking rails and four pairs of copper solar wings.
  for (let x = -48; x < 48; x += 6) {
    line(x, -2, x + 3, 2, gray);
    line(x + 3, 2, x + 6, -2, silver);
  }
  box(-48, -2, 97, 1, white);
  box(-48, 2, 97, 2, steel);
  box(-48, 2, 97, 1, gray);
  for (const x of [-39, -21, 21, 39]) {
    box(x - 1, -5, 3, 11, gray);
    box(x, -5, 1, 11, white);
    box(x - 2, -2, 5, 5, steel);
    box(x - 2, -2, 4, 2, silver);
    box(x, 0, 1, 1, cyan);
    for (const y of [-21, 4]) {
      for (const left of [x - 8, x + 1]) {
        box(left, y, 7, 18, '#7b394e');
        box(left, y, 1, 18, gold);
        for (let j = 0; j < 6; j++) {
          box(left + 1, y + 3 * j, 5, 2, j === 1 ? gold : copper);
          box(left + 4, y + 3 * j, 2, 2, '#ba6151');
        }
      }
    }
  }
  // Overlapping pressurised modules, radiator fins and the robotic arm.
  for (const x of [-12, 7]) {
    box(x, -14, 6, 12, gray);
    for (let i = 0; i < 4; i++) box(x, -14 + 3 * i, 5, 2, silver);
    box(x, 4, 6, 10, steel);
    for (let i = 0; i < 3; i++) box(x, 5 + 3 * i, 5, 2, gray);
  }
  line(3, -6, 15, -13, white);
  line(15, -13, 14, -18, silver);
  box(13, -19, 3, 2, gold);
  box(-2, -21, 5, 41, steel);
  for (const y of [-17, -8, 2, 11]) {
    box(-4, y, 9, 8, steel);
    box(-3, y, 6, 7, silver);
    box(-2, y, 2, 7, white);
    box(-3, y, 7, 1, gray);
    box(1, y + 2, 2, 2, shadow);
  }
  box(-10, -2, 21, 7, steel);
  box(-10, -2, 21, 4, silver);
  box(-9, -2, 19, 2, white);
  for (const x of [-8, -4, 3, 7]) box(x, -2, 1, 6, gray);
  box(-2, -2, 5, 6, shadow);
  box(-1, -1, 3, 3, cyan);
  box(-3, 10, 7, 1, pink);
  box(-1, 20, 3, 2, cyan);
}

function telescope(p) {
  const { box, line } = p;
  box(-3, -11, 3, 23, steel);
  box(-2, -11, 1, 23, white);
  panel(p, -8, -27, 3, 4);
  panel(p, -8, 10, 3, 4);
  // Stepped barrel and reinforcing hoops.
  box(-24, -4, 44, 9, gray);
  for (const [x, w, r] of [[-21, 17, 8], [-4, 23, 6]]) {
    box(x, -r, w, r * 2 + 1, steel);
    box(x, -r, w, r * 2 - 2, gray);
    box(x, -r, w, r + 2, silver);
    box(x, -r + 1, w, 2, white);
    box(x, r - 1, w, 1, '#7393ce');
    for (let i = x; i < x + w; i += 7) {
      box(i, -r, 1, r * 2, shadow);
      box(i + 1, -r + 1, 1, r + 3, white);
    }
  }
  box(-18, -4, 4, 6, navy);
  box(-17, -3, 2, 3, cyan);
  box(-10, -8, 3, 16, gold);
  box(-10, 2, 3, 6, copper);
  // Open aperture door and shaded interior.
  line(17, -6, 24, -16, white);
  line(18, -6, 25, -16, silver);
  line(19, -6, 26, -16, gray);
  for (let y = -6; y <= 6; y++) {
    const inset = Math.round((y / 4) ** 2);
    box(17 + inset, y, 6 - 2 * inset, 1, silver);
    if (Math.abs(y) < 6) box(18 + inset, y, 4 - 2 * inset, 1, navy);
  }
  box(18, -2, 1, 5, '#1671b6');
  box(19, -3, 1, 2, cyan);
}

function capsule({ box, line }) {
  // Exhaust plume tapering away from the bell.
  for (let x = 0; x < 19; x++) {
    const r = Math.floor(x / 5);
    box(x, -r, 1, r * 2 + 1, x < 7 ? '#4de3ff66' : cyan);
    if (r > 0) box(x, 1 - r, 1, r * 2 - 1, white);
  }
  box(18, -5, 3, 11, steel);
  box(20, -4, 6, 9, gray);
  box(20, 1, 6, 4, shadow);
  box(20, -3, 6, 1, silver);
  box(24, -7, 30, 15, steel);
  for (let x = 25; x < 53; x++) {
    const r = 11 - Math.max(0, Math.round((x - 41) * .53));
    box(x, -r, 1, 2 * r + 1, shadow);
    box(x, -r + 1, 1, 2 * r - 2, gray);
    box(x, -r + 1, 1, r + 2, silver);
    box(x, -r + 2, 1, 3, white);
  }
  box(27, -10, 3, 20, red);
  box(27, -10, 3, 13, pink);
  box(40, -10, 1, 20, steel);
  box(32, -5, 6, 10, gray);
  for (let y = -4; y <= 3; y += 2) box(33, y, 4, 1, steel);
  box(43, -4, 6, 8, navy);
  box(42, -3, 8, 6, navy);
  box(43, -2, 6, 4, cyan);
  box(44, -3, 4, 6, cyan);
  box(45, -1, 3, 3, '#1671b6');
  box(44, -2, 2, 1, white);
  box(52, -5, 3, 11, steel);
  box(53, -4, 2, 7, gray);
  box(55, -3, 2, 7, gold);
  line(32, -10, 28, -16, silver);
  box(27, -17, 2, 2, pink);
}

const sprites = {
  plane: [plane, -.08], balloon: [balloon, 0], satellite: [satellite, -.2],
  station: [station, .11], telescope: [telescope, -.44], capsule: [capsule, -.21]
};

export function makeFlyby(kind) {
  const [draw, tilt] = sprites[kind];
  const pixels = [];
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  // Two integer shears keep the silhouettes sharp even on a diagonal.
  function pixel(x, y, color) {
    x -= Math.round(y * tilt);
    y += Math.round(x * tilt);
    left = Math.min(left, x);
    top = Math.min(top, y);
    right = Math.max(right, x);
    bottom = Math.max(bottom, y);
    pixels.push([x, y, color]);
  }
  function box(x, y, w, h, color) {
    for (let j = y; j < y + h; j++) {
      for (let i = x; i < x + w; i++) pixel(i, j, color);
    }
  }
  function line(x, y, x2, y2, color) {
    const steps = Math.max(Math.abs(x2 - x), Math.abs(y2 - y));
    for (let i = 0; i <= steps; i++) {
      pixel(Math.round(x + (x2 - x) * i / steps), Math.round(y + (y2 - y) * i / steps), color);
    }
  }
  draw({ box, line });
  const canvas = document.createElement('canvas');
  canvas.width = right - left + 1;
  canvas.height = bottom - top + 1;
  const ctx = canvas.getContext('2d');
  for (const [x, y, color] of pixels) {
    ctx.fillStyle = color;
    ctx.fillRect(x - left, y - top, 1, 1);
  }
  return canvas;
}
