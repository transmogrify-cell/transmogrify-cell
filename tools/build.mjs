#!/usr/bin/env node
// Draws every picture in the README. No dependencies: Node 18+ only.
//
//   node tools/build.mjs          project covers -> assets/, live panels -> dist/ from data/snapshot.json
//   node tools/build.mjs --live   same, but refresh data/snapshot.json from the APIs first
//
// The live panels (mountain, contest ratings, pull-request states) are rebuilt
// every day by .github/workflows/pixel-panels.yml and served from the `output`
// branch, so no number in them is ever typed by hand. The mountain has a day and
// a night version; sky/ picks which one the README shows.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prState, ratings } from './pixel/badges.mjs';
import { cover, COVERS } from './pixel/covers.mjs';
import { mountain, SCENES } from './pixel/mountain.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = process.argv.includes('--live');
const LOGIN = process.env.GH_LOGIN || 'transmogrify-cell';
const LEETCODE_USER = 'cogentHeisnberg';
const CODEFORCES_USER = 'himcha2006';
const CODECHEF_USER = 'smack_flame_26';

const TITLE = { name: 'HIMANSHU CHANDELA', role: 'SOFTWARE ENGINEER' };

// The pull requests in the README's open-source table. Each one gets a badge,
// dist/pr-<key>.svg, showing its current state.
const PULLS = {
  soapyremote: ['pothosware/SoapyRemote', 113],
  inventree: ['adityakrmishra/InvenTree', 1],
  react: ['react/react', 38174],
  cline: ['cline/cline', 15406],
  gmscore: ['woahwhattheheck/GmsCore', 17],
  auditpulse: ['Emmanuel-Ugochukwu1/auditpulse-core', 61],
};

// --------------------------------------------------------------- live data

async function graphql(query, variables, token) {
  if (!token) throw new Error('GITHUB_TOKEN is required for --live');
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'pixel-readme' },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json();
  if (!res.ok || body.errors) throw new Error(`GitHub GraphQL: ${res.status} ${JSON.stringify(body.errors || body)}`);
  return body.data;
}

async function fetchContributions(login, token) {
  const data = await graphql(
    `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
      totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`,
    { login },
    token,
  );
  const cal = data.user.contributionsCollection.contributionCalendar;
  // GitHub's own quartile buckets, so the colours match the profile graph.
  const level = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
  const days = cal.weeks.flatMap((w) => w.contributionDays.map((d) => [d.date, d.contributionCount, level[d.contributionLevel]]));
  return { login, total: cal.totalContributions, days };
}

async function fetchPulls(token) {
  const fields = Object.entries(PULLS).map(([key, [repo, number]]) => {
    const [owner, name] = repo.split('/');
    return `${key}:repository(owner:"${owner}",name:"${name}"){pullRequest(number:${number}){state isDraft}}`;
  });
  const data = await graphql(`{${fields.join(' ')}}`, {}, token);
  return Object.fromEntries(
    Object.entries(data).map(([key, { pullRequest: pr }]) => [key, pr.state === 'OPEN' && pr.isDraft ? 'DRAFT' : pr.state]),
  );
}

async function fetchLeetCode(username) {
  const query = `query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}
    userContestRanking(username:$u){rating attendedContestsCount topPercentage badge{name}}}`;
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com', 'User-Agent': 'pixel-readme' },
    body: JSON.stringify({ query, variables: { u: username } }),
  });
  if (!res.ok) throw new Error(`LeetCode: HTTP ${res.status}`);
  const { data } = await res.json();
  if (!data?.matchedUser || !data?.userContestRanking) throw new Error('LeetCode: user not found');
  const n = Object.fromEntries(data.matchedUser.submitStatsGlobal.acSubmissionNum.map((r) => [r.difficulty.toLowerCase(), r.count]));
  const r = data.userContestRanking;
  return {
    username,
    badge: r.badge?.name ?? 'Unranked',
    rating: r.rating,
    contests: r.attendedContestsCount,
    topPercentage: r.topPercentage,
    solved: { all: n.all, easy: n.easy, medium: n.medium, hard: n.hard },
  };
}

async function fetchCodeforces(handle) {
  const get = async (path) => {
    const res = await fetch(`https://codeforces.com/api/${path}`, { headers: { 'User-Agent': 'pixel-readme' } });
    const body = await res.json();
    if (!res.ok || body.status !== 'OK') throw new Error(`Codeforces: ${res.status} ${body.comment ?? ''}`);
    return body.result;
  };
  const [info] = await get(`user.info?handles=${handle}`);
  const history = await get(`user.rating?handle=${handle}`);
  return { handle, rating: info.rating, maxRating: info.maxRating, rank: info.rank, contests: history.length };
}

// CodeChef has no public API; the profile page embeds the rating history.
async function fetchCodeChef(handle) {
  const res = await fetch(`https://www.codechef.com/users/${handle}`, { headers: { 'User-Agent': 'Mozilla/5.0 (pixel-readme)' } });
  if (!res.ok) throw new Error(`CodeChef: HTTP ${res.status}`);
  const m = (await res.text()).match(/all_rating = (\[.*?\]);/);
  if (!m) throw new Error('CodeChef: rating history not found');
  const history = JSON.parse(m[1]);
  if (!history.length) throw new Error('CodeChef: no rated contests');
  const ratings = history.map((h) => Number(h.rating));
  const rating = ratings.at(-1);
  const stars = [1400, 1600, 1800, 2000, 2200, 2500].filter((t) => rating >= t).length + 1;
  return { handle, rating, maxRating: Math.max(...ratings), stars, contests: history.length };
}

// The mountain needs GitHub, so a GitHub failure stops the run and yesterday's
// pictures stay up. Everything else falls back to its last good numbers: a
// contest site being down must not freeze the mountain.
async function orCached(name, fn, cached) {
  try {
    return await fn();
  } catch (error) {
    if (!cached) throw error;
    console.warn(`${name} unavailable, keeping cached numbers: ${error.message}`);
    return cached;
  }
}

async function refresh(old) {
  const token = process.env.GITHUB_TOKEN;
  const [github, pulls, leetcode, codeforces, codechef] = await Promise.all([
    fetchContributions(LOGIN, token),
    orCached('Pull requests', () => fetchPulls(token), old.pulls),
    orCached('LeetCode', () => fetchLeetCode(LEETCODE_USER), old.leetcode),
    orCached('Codeforces', () => fetchCodeforces(CODEFORCES_USER), old.codeforces),
    orCached('CodeChef', () => fetchCodeChef(CODECHEF_USER), old.codechef),
  ]);
  return { syncedAt: new Date().toISOString().slice(0, 10), leetcode, codeforces, codechef, pulls, github };
}

// ------------------------------------------------------------------- build

async function put(rel, svg) {
  const path = join(ROOT, rel);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, svg);
  console.log(`${(Buffer.byteLength(svg) / 1024).toFixed(1).padStart(6)} KB  ${rel}`);
}

async function main() {
  const snapshotPath = join(ROOT, 'data/snapshot.json');
  let data = JSON.parse(await readFile(snapshotPath, 'utf8'));
  if (LIVE) {
    data = await refresh(data);
    await writeFile(snapshotPath, `${JSON.stringify(data)}\n`);
  }

  for (const slug of Object.keys(COVERS)) await put(`assets/projects/${slug}.svg`, cover(slug));
  for (const scene of Object.keys(SCENES)) await put(`dist/mountain-${scene}.svg`, mountain(data, TITLE, scene));
  for (const [site, svg] of Object.entries(ratings(data))) await put(`dist/${site}.svg`, svg);
  for (const key of Object.keys(PULLS)) await put(`dist/pr-${key}.svg`, prState(data.pulls[key]));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
