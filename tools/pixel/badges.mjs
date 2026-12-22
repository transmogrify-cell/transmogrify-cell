// Small live panels: contest ratings and pull-request states.

import { Canvas, C } from './core.mjs';

const GLYPHS = {
  leetcode: ['.....##...', '....##....', '...##.....', '..##......', '.##...##..', '.##.....#.', '..##..##..', '...####...', '....##....'],
  codeforces: ['.....##...', '.....##...', '.....##...', '##...##...', '##...##.##', '##...##.##', '##...##.##', '##...##.##', '##...##.##'],
  codechef: ['..##..##..', '.########.', '##########', '##########', '.########.', '..######..', '..#.##.#..', '..######..', '..........'],
};

const CF_RANK = {
  newbie: C.gray,
  pupil: C.g3,
  specialist: C.cyan,
  expert: C.blue,
  'candidate master': C.purple,
  master: C.amber,
  'international master': C.amber,
  grandmaster: C.red,
  'international grandmaster': C.red,
  'legendary grandmaster': C.red,
};
const CF_SHORT = { 'candidate master': 'CAND. MASTER', 'international master': 'INTL. MASTER', 'international grandmaster': 'INTL. GM', 'legendary grandmaster': 'LEGENDARY GM' };
const CC_STAR = { 1: C.gray, 2: C.g3, 3: C.blue, 4: C.purple, 5: C.yellow, 6: C.amber, 7: C.red };

function rating({ glyph, site, value, title, color, note }) {
  const w = 152;
  const c = new Canvas(w, 34);
  c.box(0, 0, w, 34, { fill: C.bg, border: C.line, notch: 2 });
  c.box(7, 7, 20, 20, { fill: C.panel, border: C.line });
  c.sprite(12, 13, GLYPHS[glyph], { '#': color });
  c.text(35, 11, value, '#0f2a47', { scale: 2 });
  const end = c.text(34, 10, value, C.bright, { scale: 2 });
  const x = end + 8;
  c.text(x, 9, title, color);
  c.text(x, 19, site, C.gray);
  if (x + Math.max(c.measure(title), c.measure(site)) > w - 4) throw new Error(`Rating tile too narrow for ${site} ${title}`);
  return c.toSVG({ title: `${site}: ${title}, rating ${value}`, desc: note, scale: 2 });
}

export function ratings({ leetcode: lc, codeforces: cf, codechef: cc }) {
  return {
    leetcode: rating({
      glyph: 'leetcode',
      site: 'LEETCODE',
      value: String(Math.round(lc.rating)),
      title: lc.badge.toUpperCase(),
      color: C.amber,
      note: `Top ${lc.topPercentage} percent, ${lc.contests} rated contests, ${lc.solved.all} problems solved.`,
    }),
    codeforces: rating({
      glyph: 'codeforces',
      site: 'CODEFORCES',
      value: String(cf.rating),
      title: CF_SHORT[cf.rank] ?? cf.rank.toUpperCase(),
      color: CF_RANK[cf.rank] ?? C.gray,
      note: `Highest rating ${cf.maxRating}, ${cf.contests} contests.`,
    }),
    codechef: rating({
      glyph: 'codechef',
      site: 'CODECHEF',
      value: String(cc.rating),
      title: '★'.repeat(cc.stars),
      color: CC_STAR[cc.stars] ?? C.gray,
      note: `${cc.stars} star, highest rating ${cc.maxRating}, ${cc.contests} contests.`,
    }),
  };
}

// GitHub's own colours for each state.
const STATE = {
  MERGED: ['MERGED', C.purple, '#2a1f45'],
  OPEN: ['OPEN', C.g3, '#0f2f1b'],
  DRAFT: ['DRAFT', C.gray, C.raised],
  CLOSED: ['CLOSED', C.redHi, '#3a1517'],
};

export function prState(state) {
  const [label, ink, fill] = STATE[state];
  const w = new Canvas(1, 1).measure(label) + 10;
  const c = new Canvas(w, 13);
  c.box(0, 0, w, 13, { fill, border: ink });
  c.text(5, 3, label, ink);
  return c.toSVG({ title: label.toLowerCase(), desc: `Pull request ${label.toLowerCase()}`, scale: 2 });
}
