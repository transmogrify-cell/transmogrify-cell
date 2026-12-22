// The README can only point at one picture, so it points here, and this sends
// it to the day or the night version by the clock in India.
//
// The pictures stay on the repository's `output` branch. Deploy this again only
// when the rule below changes, from the sky/ folder:
//
//   vercel deploy --prod

const PICTURES = 'https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output';
const SUNRISE = 6;
const SUNSET = 18;

export function GET() {
  // India is UTC+5:30 all year.
  const hour = new Date(Date.now() + 5.5 * 3600_000).getUTCHours();
  const scene = hour >= SUNRISE && hour < SUNSET ? 'day' : 'night';
  return new Response(null, {
    status: 302,
    headers: { location: `${PICTURES}/mountain-${scene}.svg`, 'cache-control': 'no-store' },
  });
}
