// Animation helpers. One rule: the still picture (no CSS, or
// prefers-reduced-motion) is always complete; CSS only hides or moves things.

const fmt = (v) => +v.toFixed(3);

// n mutually exclusive frames; frame 0 is the static fallback.
export function frames(c, prefix, n, period, draw) {
  for (let i = 0; i < n; i++) {
    const cls = `${prefix}${i}`;
    c.use(cls, cls, i ? ' opacity="0"' : '');
    draw(i);
    const a = (i * 100) / n;
    const b = ((i + 1) * 100) / n;
    const kf = i === 0 ? `0%{opacity:1}${fmt(b)}%{opacity:0}100%{opacity:0}` : `0%{opacity:0}${fmt(a)}%{opacity:1}${fmt(b)}%{opacity:0}`;
    c.style(`.${cls}{animation:${cls} ${period}s steps(1,end) infinite}@keyframes ${cls}{${kf}}`);
  }
  c.use('base');
}

export function blink(c, cls, period, { delay = 0, low = 0 } = {}) {
  c.style(`.${cls}{animation:${cls} ${period}s steps(1,end) ${-delay}s infinite}@keyframes ${cls}{0%{opacity:1}50%{opacity:${low}}}`);
}
