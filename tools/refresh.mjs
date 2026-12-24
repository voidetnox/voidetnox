// Draws assets/stats.svg from GitHub contribution data. Node 20+, no dependencies.
//   GITHUB_TOKEN=$(gh auth token) node tools/refresh.mjs
import fs from 'node:fs';

const USER = process.env.PROFILE_USER ?? 'voidetnox';
const token = process.env.GITHUB_TOKEN;
if (!token) { console.error('GITHUB_TOKEN is required'); process.exit(2); }

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmt = (n) => n >= 10000 ? `${(n / 1000).toFixed(1)}k` : n.toLocaleString('en-US');

const query = `query($login: String!) { user(login: $login) {
  createdAt followers { totalCount }
  contributedTo: repositoriesContributedTo(privacy: PUBLIC, includeUserRepositories: false) { totalCount }
  contributionsCollection {
    contributionCalendar { totalContributions } restrictedContributionsCount
    totalCommitContributions totalPullRequestContributions totalPullRequestReviewContributions
    pullRequestContributionsByRepository(maxRepositories: 25) {
      repository { nameWithOwner isPrivate owner { login } } contributions { totalCount } }
  } } }`;
const res = await fetch('https://api.github.com/graphql', {
  method: 'POST', headers: { Authorization: `bearer ${token}`, 'User-Agent': USER },
  body: JSON.stringify({ query, variables: { login: USER } }),
});
const { data, errors } = await res.json();
if (errors || !data?.user) { console.error(JSON.stringify(errors ?? data)); process.exit(1); }
const u = data.user;
const c = u.contributionsCollection;

// A local run with a personal token also sees private repos; never draw their names.
const upstream = c.pullRequestContributionsByRepository
  .filter((r) => !r.repository.isPrivate && r.repository.owner.login !== USER)
  .map((r) => ({ name: r.repository.nameWithOwner, n: r.contributions.totalCount }))
  .sort((a, b) => b.n - a.n).slice(0, 5);
const years = Math.floor((Date.now() - new Date(u.createdAt)) / (365.25 * 864e5));
const tiles = [
  ['contributions, 1 yr', c.contributionCalendar.totalContributions + c.restrictedContributionsCount],
  ['commits, 1 yr', c.totalCommitContributions],
  ['pull requests, 1 yr', c.totalPullRequestContributions],
  ['reviews, 1 yr', c.totalPullRequestReviewContributions],
  ['upstream repos', u.contributedTo.totalCount],
  ['years on GitHub', years],
];

const F = `font-family="'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace"`;
const max = Math.max(1, ...upstream.map((r) => r.n));
const bars = upstream.length
  ? upstream.map((r, i) => {
    const y = 112 + i * 40, w = Math.max(4, (r.n / max) * 420);
    return `<text x="420" y="${y}" font-size="15" fill="#e6edf0">${esc(r.name)}</text>`
      + `<rect x="420" y="${y + 9}" width="${w.toFixed(1)}" height="8" fill="url(#ember)"/>`
      + `<text x="${(428 + w).toFixed(1)}" y="${y + 17}" font-size="13" fill="#7d8a94">${r.n} PR</text>`;
  }).join('')
  : `<text x="420" y="132" font-size="15" fill="#7d8a94">the night is still young</text>`;
const tileSvg = tiles.map(([label, n], i) => `<g transform="translate(40 ${116 + i * 34})"><text font-size="20" font-weight="700" fill="#6fd3b8">${fmt(n)}</text><text x="64" font-size="14" fill="#7d8a94">${esc(label)}</text></g>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="340" viewBox="0 0 1200 340" ${F}>
<defs><linearGradient id="ember" x1="0" x2="1"><stop offset="0" stop-color="#b3362f"/><stop offset="1" stop-color="#c9a24a"/></linearGradient></defs>
<rect width="1200" height="340" fill="#0a0d12"/><rect x="10" y="10" width="1180" height="320" fill="none" stroke="#1e2a33" stroke-width="2"/>
<g fill="none" stroke="#c9a24a" stroke-width="2"><path d="M10 36 V10 H36"/><path d="M1190 36 V10 H1164"/><path d="M10 304 V330 H36"/><path d="M1190 304 V330 H1164"/></g>
<text x="40" y="64" font-size="14" letter-spacing="5" fill="#7d8a94"><tspan fill="#c9a24a">◆</tspan> MÍMISBRUNNR</text>
<text x="420" y="64" font-size="14" letter-spacing="5" fill="#7d8a94">UPSTREAM, LAST 12 MONTHS</text>
<line x1="390" y1="44" x2="390" y2="300" stroke="#1e2a33" stroke-width="2"/>
${tileSvg}${bars}
<text x="1160" y="306" font-size="12" fill="#7d8a94" text-anchor="end">updated ${new Date().toISOString().slice(0, 10)} · <tspan fill="#6fd3b8">void et nox</tspan></text>
</svg>
`;
fs.writeFileSync('assets/stats.svg', svg);
console.log('assets/stats.svg', Object.fromEntries(tiles), upstream);
