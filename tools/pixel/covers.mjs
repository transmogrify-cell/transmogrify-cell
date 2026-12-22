// One small scene per project, showing what the thing does.
// 160x72 art pixels; the README shows them two to a row.

import { Canvas, C } from './core.mjs';
import { blink, frames } from './motion.mjs';

const W = 160;
const H = 72;
const INK = '#0b0f14';

function stage(fill) {
  const c = new Canvas(W, H);
  c.box(0, 0, W, H, { fill, border: C.line, notch: 2 });
  return c;
}

// Outline with a filled name tag, the way detectors label what they find.
function detection(c, x, y, w, h, label, color) {
  c.hline(x, y, w, color).hline(x, y + h - 1, w, color).vline(x, y, h, color).vline(x + w - 1, y, h, color);
  c.rect(x, y - 9, c.measure(label) + 5, 9, color);
  c.text(x + 3, y - 8, label, INK);
}

function polyline(c, points, color) {
  for (let i = 1; i < points.length; i++) c.line(...points[i - 1], ...points[i], color);
}

const BUST = [
  '........HHHHHHHH........',
  '......HHhhhhhhHHHH......',
  '.....HHhhHHHHHHHHHH.....',
  '....HHHHHHHHHHHHHHHH....',
  '...HHHHHHHHHHHHHHHHHH...',
  '...HHHHHHHHHHHHHHHHHH...',
  '..HHHHHHHSHHHHHSHHHHHH..',
  '..HHHHHHSSSHHHSSSSHHHH..',
  '..HHHSSSSSSSSSSSSSSHHH..',
  '..HHSSSSSSSSSSSSSSSSHH..',
  '..HSSSSSSSSSSSSSSSSSSH..',
  '..HSSSWESSSSSSSSWESSSH..',
  '.sSSSSEESSSSSSSSEESSSSs.',
  '.sSSSSSSSSSSSSSSSSSSSSs.',
  '..SSSSSSSSSSSSSSSSSSSS..',
  '..SSSSSSSSSssSSSSSSSSS..',
  '...SSSSSSSSSSSSSSSSSS...',
  '....sSSSSSSSSSSSSSSs....',
  '......ssSSSSSSSSss......',
  '.........ssSSss.........',
  '.........SSssSS.........',
  '....TTTTTSSSSSSTTTTT....',
  '..TTTTTTTTSSSSTTTTTTTT..',
  '.TTTTTTTTTTttTTTTTTTTTT.',
  'TTTTTTTTTTTttTTTTTTTTTTT',
  'TTTtTTTTTTTttTTTTTTTtTTT',
  'TTTtTTTTTTTttTTTTTTTtTTT',
  'TTTtTTTTTTTttTTTTTTTtTTT',
  'TTTtTTTTTTTttTTTTTTTtTTT',
  'TTTtTTTTTTTttTTTTTTTtTTT',
];
const PERSON = { S: C.skin, s: C.skinDk, H: '#4b3324', h: '#6b4a35', E: C.void, W: C.bright, T: C.btn, t: C.g1 };

function rice() {
  const c = stage('#0d1511');

  // The editor being worked in
  c.box(8, 9, 92, 54, { fill: '#151918', border: '#2c332f' });
  c.rect(9, 10, 90, 7, '#1d2220');
  [C.red, C.amber, C.g2].forEach((col, i) => c.rect(12 + i * 4, 12, 2, 2, col));
  const code = [
    [0, [14, C.purple], [18, C.blue], [10, C.gray]],
    [4, [10, C.purple], [14, C.text], [5, C.amber]],
    [4, [7, C.purple], [20, C.text]],
    [8, [22, C.blue], [9, C.g3]],
    [8, [12, C.text], [16, C.gray]],
    [4, [16, C.purple], [8, C.amber]],
    [0, [3, C.text]],
    [0, [12, C.purple], [20, C.blue]],
  ];
  code.forEach(([indent, ...parts], row) => {
    let x = 14 + indent;
    for (const [w, col] of parts) {
      c.rect(x, 21 + row * 5, w, 2, col);
      x += w + 2;
    }
  });
  // A capture in progress: marching selection around three lines
  frames(c, 'cap', 2, 0.9, (f) => {
    const [x, y, w, h] = [15, 28, 48, 18];
    for (let i = 0; i < w; i++) if ((i + f * 2) % 4 < 2) c.rect(x + i, y, 1, 1, '#b7dba3').rect(x + i, y + h - 1, 1, 1, '#b7dba3');
    for (let i = 0; i < h; i++) if ((i + f * 2) % 4 < 2) c.rect(x, y + i, 1, 1, '#b7dba3').rect(x + w - 1, y + i, 1, 1, '#b7dba3');
  });

  // The floating panel
  c.box(77, 14, 76, 52, { fill: '#212623', border: '#6f8a6b' });
  c.sprite(82, 17, ['....gG', '..gGGG', '.gGGGs', '.GGGGs', 'gGGGs.', 'GGGs..', 'Gs....'], { g: '#fffdf5', G: '#ece6d6', s: '#b9b19b' });
  c.text(92, 17, 'Rice', '#ece6d6');
  c.rect(144, 19, 3, 3, C.g3);
  c.hline(78, 27, 74, '#343c37');
  // Three screenshots waiting in the tray
  [[C.purple, C.blue], [C.amber, C.text], [C.g3, C.gray]].forEach(([a, b], i) => {
    const x = 81 + i * 23;
    c.box(x, 30, 21, 13, { fill: '#121513', border: '#47524a' });
    c.rect(x + 3, 33, 9, 1, a).rect(x + 3, 35, 14, 1, b).rect(x + 3, 37, 7, 1, C.mute).rect(x + 3, 39, 11, 1, a);
  });
  c.rect(82, 46, 52, 1, '#ece6d6').rect(82, 49, 60, 1, '#a9b0a4').rect(82, 52, 38, 1, '#a9b0a4');
  c.box(81, 55, 68, 8, { fill: '#121513', border: '#47524a' });
  c.use('riceCur', 'riceCur');
  c.vline(84, 57, 4, C.g3);
  blink(c, 'riceCur', 1.1);
  c.use('base');
  c.rect(141, 57, 6, 4, '#ece6d6');
  return c;
}

function smartVision() {
  const c = stage('#101a29');
  c.rect(1, 58, W - 2, 13, '#0b121d').hline(1, 58, W - 2, '#1d2b40');
  for (const [x, y, sx, sy] of [[4, 4, 1, 1], [155, 4, -1, 1], [4, 67, 1, -1], [155, 67, -1, -1]]) {
    for (let i = 0; i < 6; i++) c.px(x + i * sx, y, C.dim), c.px(x, y + i * sy, C.dim);
  }
  c.sprite(18, 28, BUST, PERSON);
  detection(c, 13, 23, 35, 36, 'PERSON', C.blue);

  c.sprite(68, 46, ['wwwwwwwww...', 'wccccccwwww.', 'wwwwwwwww.ww', 'wwwwwwwww..w', 'wwwwwwwww..w', 'wwwwwwwwwww.', 'wwwwwwwww...', 'wwwwwwwww...', '.sssssss....'], { w: '#dfe6ee', c: '#6f4a2f', s: '#a8b4c2' });
  frames(c, 'steam', 2, 1.4, (f) => {
    c.vline(71 + f, 40, 2, C.dim).vline(72 - f, 42, 2, C.dim).vline(75 - f, 39, 2, C.dim).vline(74 + f, 41, 2, C.dim);
  });
  detection(c, 64, 37, 20, 21, 'CUP', C.amber);

  // MediaPipe's 21 hand keypoints
  const wrist = [128, 61];
  const fingers = [
    [[118, 55], [112, 49], [108, 43], [104, 38]],
    [[121, 44], [118, 35], [117, 29], [115, 24]],
    [[127, 43], [127, 33], [127, 26], [127, 21]],
    [[133, 44], [136, 35], [137, 29], [139, 24]],
    [[139, 48], [143, 41], [146, 36], [148, 31]],
  ];
  polyline(c, [wrist, fingers[1][0], fingers[2][0], fingers[3][0], fingers[4][0], wrist], C.g1);
  for (const finger of fingers) polyline(c, [finger === fingers[0] ? wrist : finger[0], ...finger], C.g2);
  for (const [x, y] of [wrist, ...fingers.flat()]) c.rect(x - 1, y - 1, 2, 2, C.bright);
  c.rect(113, 7, c.measure('HAND') + 5, 9, C.g3).text(116, 8, 'HAND', INK);
  return c;
}

function personRecognizer() {
  const c = stage(C.bg);
  c.box(8, 7, 58, 58, { fill: '#142235', border: C.line });
  // Long hair behind the face, shoulders running out of the frame
  const alice = { ...PERSON, H: '#3a2454', h: '#5a3b80', T: '#8957e5', t: '#6a3fc0' };
  c.rect(26, 29, 4, 26, '#2a1a3d').rect(44, 29, 4, 26, '#2a1a3d');
  c.sprite(25, 22, BUST, alice);
  for (let y = 52; y < 64; y++) c.sprite(25, y, BUST.slice(-1), alice);
  // Face crop
  const [x0, y0, x1, y1] = [20, 18, 53, 47];
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) {
    for (let i = 0; i < 7; i++) c.px(x + i * sx, y, C.g3), c.px(x, y + i * sy, C.g3);
  }
  // Softmax over the people it was taught
  for (const [i, [name, share, col]] of [['ALICE', 1, C.g3], ['BOB', 0.12, C.blue], ['UNKNOWN', 0.05, C.gray]].entries()) {
    const y = 11 + i * 18;
    c.text(76, y, name, i ? C.gray : C.bright);
    c.rect(76, y + 9, 74, 4, C.raised);
    c.rect(76, y + 9, Math.round(68 * share), 4, col);
  }
  return c;
}

const APPLE = ['...sl...', '..rsrr..', '.rrrrrr.', 'rhrrrrrd', 'rhrrrrrd', 'rrrrrrdd', '.rrrrdd.', '..rddd..'];
const BANANA = ['......b.', '.....yy.', '.....yy.', '....yyo.', '...yyyo.', 'b.yyyo..', '.yyyoo..', '..ooo...'];
const FRUIT = { r: '#f85149', d: '#b62324', h: '#ffb3ad', s: '#7a4b2a', l: C.g2, y: '#f2cc60', o: '#c9962c', b: '#6b4f1d' };

function imageTrainer() {
  const c = stage('#11110f');
  const gold = '#c99b3b';
  [[APPLE, '#6d6ff2', 7], [BANANA, C.red, 39]].forEach(([fruit, dot, y]) => {
    c.box(8, y, 50, 26, { fill: '#1c1b19', border: '#34322e' });
    c.rect(12, y + 4, 3, 3, dot).rect(18, y + 5, 16, 1, C.gray);
    for (let i = 0; i < 4; i++) {
      c.rect(11 + i * 11, y + 11, 10, 11, '#2a2825');
      c.sprite(12 + i * 11, y + 12 + (i % 2), fruit, FRUIT, { flip: i % 2 === 1 });
    }
  });

  // Wires carry samples from the classes to Train, and the model to Test
  const curve = (x0, yA, x1, yB) =>
    Array.from({ length: x1 - x0 + 1 }, (_, i) => {
      const t = i / (x1 - x0);
      return [x0 + i, Math.round(yA + (yB - yA) * t * t * (3 - 2 * t))];
    });
  const wires = [curve(58, 20, 72, 34), curve(58, 52, 72, 38), curve(107, 36, 118, 36)];
  for (const wire of wires) polyline(c, wire, '#5c4a24');
  frames(c, 'flow', 4, 0.8, (f) => {
    for (const wire of wires) wire.forEach(([x, y], i) => (i - f + 40) % 4 === 0 && c.rect(x, y, 1, 1, '#ffd977'));
  });

  c.box(72, 29, 35, 15, { fill: '#8b8ff5', border: '#a9acfa' });
  c.text(75, 33, 'TRAIN', INK);

  c.box(118, 12, 34, 48, { fill: '#1c1b19', border: '#34322e' });
  c.rect(123, 16, 24, 20, '#2a2825');
  c.sprite(131, 22, APPLE, FRUIT);
  c.rect(123, 41, 24, 3, '#2f2d29').rect(123, 41, 22, 3, '#8b8ff5');
  c.rect(123, 47, 24, 3, '#2f2d29').rect(123, 47, 2, 3, C.red);
  c.rect(123, 53, 13, 2, gold);
  return c;
}

function predictPlay() {
  const c = stage('#0c1512');
  const line = '#cfe8d6';
  for (let i = 0; i < 8; i++) c.rect(9 + i * 11, 10, 11, 52, i % 2 ? '#17643a' : '#1b7443');
  const pitch = [12, 13, 81, 46];
  c.hline(pitch[0], pitch[1], pitch[2], line).hline(pitch[0], pitch[1] + pitch[3] - 1, pitch[2], line);
  c.vline(pitch[0], pitch[1], pitch[3], line).vline(pitch[0] + pitch[2] - 1, pitch[1], pitch[3], line).vline(52, 13, 46, line);
  for (let a = 0; a < 360; a += 4) c.px(52 + 9 * Math.cos((a * Math.PI) / 180), 35.5 + 9 * Math.sin((a * Math.PI) / 180), line);
  for (const [x, w] of [[12, 13], [80, 13]]) c.hline(x, 24, w, line).hline(x, 47, w, line).vline(x === 12 ? 24 : 80, 24, 24, line);
  frames(c, 'ball', 2, 1.6, (f) => {
    const [x, y] = f ? [70, 26] : [66, 30];
    c.rect(x, y, 3, 3, '#ffffff').px(x + 2, y + 2, C.gray);
  });

  c.box(104, 7, 49, 58, { fill: C.panel, border: C.line });
  c.text(109, 11, 'ODDS', C.amber);
  [['1', '1.85'], ['X', '3.40'], ['2', '4.20']].forEach(([side, odd], i) => {
    const y = 21 + i * 11;
    c.box(107, y, 43, 10, { fill: i ? C.raised : C.btn, border: i ? C.line : C.g3 });
    c.text(111, y + 2, side, i ? C.gray : C.bright);
    c.text(146 - c.measure(odd), y + 2, odd, C.bright);
  });
  c.rect(107, 56, 43, 6, C.amber).rect(119, 58, 19, 2, INK);
  return c;
}

function salary() {
  const c = stage(C.bg);
  for (let y = 16; y < 58; y += 10) for (let x = 19; x < 106; x += 3) c.px(x, y, C.raised);
  c.vline(17, 9, 51, C.mute).hline(17, 59, 90, C.mute);
  // Developers: more years, more pay, with the usual scatter
  const spread = [6, -5, 3, -8, 5, -2, 8, -6, 1, -9, 4, 7, -4, -1, 9, -7, 2, 5, -3, -8, 6, 0, -5, 7, 3, -6];
  spread.forEach((off, i) => {
    const x = 21 + i * 3.2;
    c.rect(x, 53 - 34 * ((x - 18) / 88) ** 0.72 + off, 2, 2, i % 3 ? C.blue : C.purple);
  });
  let prev = null;
  for (let x = 18; x <= 105; x++) {
    const y = Math.round(54 - 34 * ((x - 18) / 88) ** 0.72);
    if (prev !== null) c.line(x - 1, prev, x, y, C.amber);
    prev = y;
  }

  c.box(114, 9, 38, 54, { fill: C.panel, border: C.line });
  c.text(127, 15, '$', C.g1, { scale: 2 });
  c.text(126, 14, '$', C.g3, { scale: 2 });
  c.rect(119, 35, 20, 1, C.gray).rect(119, 39, 28, 2, C.line).rect(119, 39, 17, 2, C.blue).rect(135, 37, 3, 6, C.bright);
  c.rect(119, 47, 14, 1, C.gray);
  c.rect(119, 52, 28, 7, C.btn).rect(126, 55, 14, 1, C.bright);
  return c;
}

const RUPEE = ['#######', '...##..', '#######', '....#..', '####...', '..#....', '...#...', '....#..', '.....#.'];

function flakeFinance() {
  const c = stage('#0d1420');
  // Bills going in: two sheets and the receipt being read
  c.rect(9, 13, 27, 34, '#7d8a99').rect(13, 17, 27, 36, '#b4bfcb');
  const [x, y] = [17, 21];
  c.rect(x, y, 27, 40, '#eef2f6');
  for (let i = 0; i < 27; i += 4) c.rect(x + i, y + 39, 2, 1, '#0d1420').px(x + i + 1, y + 38, '#0d1420');
  c.sprite(x + 10, y + 4, RUPEE, { '#': '#1d2733' });
  [[17, 6], [13, 7], [19, 5], [11, 8]].forEach(([w, n], i) => c.rect(x + 3, y + 17 + i * 5, w - 4, 1, '#8b98a7').rect(x + 24 - n, y + 17 + i * 5, n, 1, '#3b4857'));
  frames(c, 'scan', 4, 2.4, (f) => c.rect(x - 2, y + 6 + f * 9, 31, 1, C.cyan));
  frames(c, 'feed', 3, 0.9, (f) => {
    for (let i = 0; i < 3; i++) c.sprite(49 + i * 4, 35, ['#..', '.#.', '..#', '.#.', '#..'], { '#': i === f ? C.cyan : C.mute });
  });
  // The same asset losing value in three books at once
  [['ACT', C.blue, [30, 24, 18, 12, 6]], ['TAX', C.amber, [30, 19, 12, 8, 5]], ['MGT', C.purple, [30, 27, 22, 15, 6]]].forEach(([book, col, values], i) => {
    const bx = 65 + i * 30;
    c.box(bx, 10, 27, 52, { fill: C.panel, border: C.line });
    c.rect(bx + 1, 11, 25, 10, col);
    c.text(bx + 14 - c.measure(book) / 2, 12, book, INK);
    values.forEach((v, k) => c.rect(bx + 4 + k * 4, 58 - v, 3, v, col));
    c.hline(bx + 3, 58, 21, C.mute);
  });
  return c;
}

function shoppingTrends() {
  const c = stage(C.bg);
  // Spend by category
  c.vline(12, 12, 47, C.mute).hline(12, 59, 45, C.mute);
  [[34, C.blue], [41, C.purple], [29, C.amber], [22, C.g3]].forEach(([v, col], i) => c.rect(16 + i * 10, 59 - v, 8, v, col));
  // Purchases by season
  const slices = [[0.27, '#79c0ff'], [0.51, C.g2], [0.75, C.yellow], [1, '#e5813a']];
  for (let dy = -17; dy <= 17; dy++) {
    for (let dx = -17; dx <= 17; dx++) {
      const d = Math.hypot(dx, dy);
      if (d > 17.3 || d < 7.5) continue;
      const turn = (Math.atan2(dy, dx) / (2 * Math.PI) + 1.25) % 1;
      c.px(82 + dx, 36 + dy, slices.find(([end]) => turn < end)[1]);
    }
  }
  // Correlation matrix, in the notebook's own browns and yellows
  const heat = ['#3e2723', '#6d4c41', '#b98634', '#ffca28', '#ffeb3b'];
  const cell = [[4, 1, 2, 0], [1, 4, 0, 1], [2, 0, 4, 3], [0, 1, 3, 4]];
  cell.forEach((row, j) => row.forEach((v, i) => c.rect(109 + i * 11, 15 + j * 11, 10, 10, heat[v])));
  return c;
}

export const COVERS = {
  rice: [rice, 'Rice floating over a code editor, with three screenshots attached to one question'],
  'flake-finance': [flakeFinance, 'Bills being scanned into three ledgers, each depreciating the same asset its own way'],
  'smart-vision': [smartVision, 'A camera view with boxes around a person and a cup, and keypoints on a hand'],
  'person-recognizer': [personRecognizer, 'A cropped face matched to the name Alice, ahead of Bob and Unknown'],
  'image-trainer': [imageTrainer, 'Apple and banana photos flowing into a Train button, then an apple being recognised'],
  predictplay: [predictPlay, 'A football pitch next to a card of match odds'],
  'salary-prediction': [salary, 'A scatter plot of pay against experience with a fitted curve and a prediction form'],
  'shopping-trends': [shoppingTrends, 'A bar chart, a ring chart and a correlation matrix of shopping data'],
};

export function cover(slug) {
  const [draw, desc] = COVERS[slug];
  return draw().toSVG({ title: desc, desc, scale: 4 });
}
