// The contribution graph as a mountain range. The landscape is the data:
//
//   one peak = one week, height = contributions that week (linear scale)
//   one tree = one day with a contribution, colour = GitHub's own level
//   the flag = the best week
//
// Tall weeks are drawn first and short ones last, so every summit stays
// visible in front of the bigger ones behind it. The rock is seeded from the
// week's date, so a week keeps its shape while it drifts left over the year.

import { Canvas, C } from './core.mjs';
import { blink, frames } from './motion.mjs';

const W = 320;
const H = 180;
const X0 = 8;
const X1 = 312;
const GROUND = 150; // where the range meets the plain
const TOP = 60; // the best week always reaches this row
const RISE = GROUND - TOP;
const LEVELS = [null, '#0f5230', C.g1, C.g2, C.g3];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const utc = (date) => new Date(`${date}T00:00:00Z`);
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const [p, q] = [hex(a), hex(b)];
  return `#${p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

function rng(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 1-D noise in [-1, 1]: random knots every `cell` pixels, eased between.
function noise(r, cell) {
  const knots = Array.from({ length: 96 }, () => r() * 2 - 1);
  return (x) => {
    const p = (((x / cell) % 96) + 96) % 96;
    const i = Math.floor(p);
    const f = p - i;
    const e = f * f * (3 - 2 * f);
    return knots[i] * (1 - e) + knots[(i + 1) % 96] * e;
  };
}

// Sunday-first weeks, the way GitHub groups them.
export function weekly(days) {
  const weeks = [];
  for (const [date, count] of days) {
    if (!weeks.length || utc(date).getUTCDay() === 0) weeks.push({ start: date, total: 0 });
    weeks.at(-1).total += count;
  }
  return weeks;
}

// Four tones per zone: moonlit, half-lit, shade, deep shade.
const SNOW = ['#f0f6fc', '#cddcea', '#8fa8c2', '#6b85a3'];
const ROCK = ['#6b8599', '#506a7b', '#2d4253', '#213242'];
const MOSS = ['#2f7d4c', '#256740', '#154530', '#103626'];
const HAZE = '#27466a';

function peak(c, x, h, seed) {
  const r = rng(seed);
  const far = Math.round((h / RISE) * 5) / 5; // taller = further back = hazier
  const zone = (tones, amount) => tones.map((t) => mix(t, HAZE, far * amount));
  const [snow, rock, moss] = [zone(SNOW, 0.04), zone(ROCK, 0.3), zone(MOSS, 0.42)];

  const wobbleL = noise(r, 5);
  const wobbleR = noise(r, 5);
  const spine = noise(r, 7);
  const teeth = noise(r, 2.6);
  const drift = 0.05 + r() * 0.2;
  // Gullies fan out from the summit: start depth, angle, width, tone.
  const gullies = [
    [4 + r() * 5, -0.5 + r() * 0.16, 0.15 + r() * 0.08, 1],
    [14 + r() * 8, -0.9 + r() * 0.12, 0.1 + r() * 0.08, 1],
    [18 + r() * 10, -0.16 + r() * 0.1, 0.07 + r() * 0.05, 1],
    [6 + r() * 6, 0.48 + r() * 0.14, 0.13 + r() * 0.1, 3],
    [20 + r() * 10, 0.84 + r() * 0.1, 0.09 + r() * 0.06, 3],
  ];

  for (let d = 0; d <= h; d++) {
    const y = GROUND - h + d;
    const half = 0.52 * d + 0.0021 * d * d;
    const loose = Math.min(3.2, 0.3 + d * 0.07);
    const left = Math.round(x - half + wobbleL(d) * loose);
    const right = Math.round(x + half + wobbleR(d) * loose);
    for (let px = Math.max(1, left); px <= Math.min(W - 2, right); px++) {
      const a = (px - x - spine(d) * loose * 1.2) / (half + 1.4);
      let k = a > drift ? 2 : 0;
      for (const [from, at, width, tone] of gullies) {
        if (d > from && Math.abs(a - at) < width * Math.min(1, (d - from) / 10)) k = tone;
      }
      if (px === left && d > 1) k = 0;
      const alt = GROUND - y + teeth(px) * 5 + (k === 1 || k === 3 ? -4 : 2);
      const tones = alt > RISE * 0.6 ? snow : alt > RISE * 0.27 ? rock : moss;
      c.px(px, y, tones[k]);
    }
  }
}

function sky(c, keepClear) {
  const bands = ['#010409', '#030914', '#06101f', '#09182c', '#0d2139', '#122b47', '#183655'];
  const edge = [1, 26, 48, 68, 86, 104, 124, GROUND];
  const at = (y) => bands[edge.findIndex((e, i) => y >= e && y < edge[i + 1])];
  const moon = { x: 58, y: 92, r: 13 };
  for (let y = 1; y < GROUND; y++) {
    for (let x = 1; x < W - 1; x++) {
      // One dithered row where two bands meet.
      const row = edge.includes(y + 1) && x % 2 === 0 ? y + 1 : y;
      const d = Math.hypot(x - moon.x, y - moon.y);
      const glow = d < 19 ? 0.13 : d < 27 ? 0.06 : 0;
      c.px(x, y, glow ? mix(at(row) ?? at(y), '#a9c4e6', glow) : at(row) ?? at(y));
    }
  }

  const r = rng('stars');
  for (let i = 0; i < 90; i++) {
    const x = 4 + Math.floor(r() * (W - 8));
    const y = 5 + Math.floor(r() ** 1.3 * 104);
    const bright = r() > 0.72;
    if (Math.hypot(x - moon.x, y - moon.y) < 30) continue;
    if (keepClear.some(([bx, by, bw, bh]) => x > bx - 4 && x < bx + bw + 4 && y > by - 4 && y < by + bh + 4)) continue;
    c.use(i % 8 === 0 ? 'twA' : i % 8 === 4 ? 'twB' : 'base');
    c.px(x, y, bright ? C.text : C.mute);
  }
  blink(c, 'twA', 3.4, { low: 0.15 });
  blink(c, 'twB', 4.6, { delay: 1.7, low: 0.15 });
  c.use('base');

  for (let y = -moon.r; y <= moon.r; y++) {
    for (let x = -moon.r; x <= moon.r; x++) {
      if (x * x + y * y > moon.r ** 2 + 3) continue;
      c.px(moon.x + x, moon.y + y, (x + 4) ** 2 + (y + 3) ** 2 > (moon.r + 1) ** 2 ? '#c3d1df' : '#e6edf5');
    }
  }
  for (const [x, y, w, h] of [[-6, -6, 4, 3], [-5, -7, 2, 1], [3, 1, 4, 3], [4, 4, 2, 1], [-7, 3, 3, 2], [2, -9, 3, 2], [-1, 8, 4, 2], [7, -4, 2, 2]]) {
    c.rect(moon.x + x, moon.y + y, w, h, '#b4c4d5');
  }
}

function forest(c, days, dayX) {
  days
    .map(([date, , level], i) => ({ x: Math.round(dayX(i)), y: GROUND + 3 + Math.floor(rng(date)() * 8), level }))
    .filter((t) => t.level > 0)
    .sort((a, b) => a.y - b.y)
    .forEach(({ x, y, level }) => {
      const tall = 3 + level;
      const lit = LEVELS[level];
      const dark = mix(lit, '#04110d', 0.5);
      for (let j = 0; j < tall; j++) {
        const half = Math.floor((j + 1) / 2);
        for (let k = -half; k <= half; k++) c.px(x + k, y - tall + j, k > 0 ? dark : lit);
      }
      c.px(x, y, '#2a221b');
    });
}

export function mountain({ github, syncedAt }, { name, role }) {
  const { days, total } = github;
  const weeks = weekly(days);
  const best = weeks.reduce((m, w) => (w.total > m.total ? w : m));
  const dayX = (i) => X0 + ((i + 0.5) * (X1 - X0)) / days.length;
  const weekX = (i) => Math.round(X0 + ((i + 0.5) * (X1 - X0)) / weeks.length);
  const height = (n) => Math.max(3, Math.round((n / Math.max(1, best.total)) * RISE));

  const c = new Canvas(W, H);
  const count = total.toLocaleString('en-US');
  const unit = 'CONTRIBUTIONS IN THE LAST YEAR';
  const right = X1 - 3;
  const nameW = c.measure(name, { scale: 2 });
  const countW = c.measure(count, { scale: 2 });
  if (11 + nameW + 12 > right - countW) throw new Error(`"${name}" and "${count}" overlap.`);

  const fx = weekX(weeks.indexOf(best));
  const mark = 'BEST WEEK ';
  const markW = c.measure(`${mark}${best.total}`);
  const mx = fx - 5 - markW > X0 ? fx - 5 - markW : fx + 13;

  c.box(0, 0, W, H, { fill: C.void, border: C.line, notch: 2 });
  sky(c, [
    [mx, TOP - 11, markW, 7],
    [11, 11, nameW, 14],
    [11, 30, c.measure(role), 7],
    [right - countW, 11, countW, 14],
    [right - c.measure(unit), 30, c.measure(unit), 7],
  ]);

  weeks
    .map((w, i) => ({ ...w, x: weekX(i) }))
    .filter((w) => w.total > 0)
    .sort((a, b) => b.total - a.total)
    .forEach((w) => peak(c, w.x, height(w.total), w.start));

  c.rect(1, GROUND, W - 2, H - GROUND - 1, '#0a1915');
  c.hline(1, GROUND, W - 2, '#143527');
  forest(c, days, dayX);

  // Each month label sits on the 1st of that month.
  days.forEach(([date], i) => {
    const d = utc(date);
    if (d.getUTCDate() !== 1) return;
    const label = MONTHS[d.getUTCMonth()];
    const x = Math.round(dayX(i));
    if (x + c.measure(label) <= X1) c.text(x, H - 13, label, C.dim);
  });

  // The flag, and what it marks.
  if (best.total > 0) {
    c.vline(fx, TOP - 11, 12, C.text);
    frames(c, 'flag', 2, 1.2, (f) => {
      c.rect(fx + 1, TOP - 11, 4, 5, C.red);
      c.rect(fx + 5, TOP - (f ? 10 : 11), 3, 4, f ? C.redDk : C.red);
    });
    c.text(c.text(mx, TOP - 11, mark, C.gray), TOP - 11, String(best.total), C.bright);
  }

  c.text(12, 12, name, '#0f2a47', { scale: 2 });
  c.text(11, 11, name, C.bright, { scale: 2 });
  c.text(11, 30, role, C.gray);
  c.text(right - countW, 11, count, C.g3, { scale: 2 });
  c.text(right - c.measure(unit), 30, unit, C.gray);

  const active = days.filter(([, n]) => n > 0).length;
  return c.toSVG({
    title: `${count} GitHub contributions in the last year, drawn as a mountain range`,
    desc: `Each peak is one week and each tree is one of ${active} active days. The highest peak is the week of ${best.start} with ${best.total} contributions. Synced ${syncedAt}.`,
  });
}
