import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const username = process.env.GH_USERNAME || "Chetan-Biranje";
const token = process.env.GH_TOKEN;
const outputPath = process.env.OUTPUT_PATH || "assets/shadex-v3/activity-overview.svg";

if (!token) {
  throw new Error("GH_TOKEN is required to read the GitHub contribution calendar.");
}

const now = new Date();
const from = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
const query = [
  "query($login: String!, $from: DateTime!, $to: DateTime!) {",
  "  user(login: $login) {",
  "    login",
  "    followers { totalCount }",
  "    repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false) {",
  "      totalCount",
  "      nodes { stargazerCount }",
  "    }",
  "    contributionsCollection(from: $from, to: $to) {",
  "      totalCommitContributions",
  "      totalIssueContributions",
  "      totalPullRequestContributions",
  "      totalPullRequestReviewContributions",
  "      contributionCalendar {",
  "        totalContributions",
  "        weeks { contributionDays { date weekday contributionCount } }",
  "      }",
  "    }",
  "  }",
  "}"
].join("\n");

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Authorization: "Bearer " + token,
    "Content-Type": "application/json",
    "User-Agent": "ShadeX-Activity-Overview"
  },
  body: JSON.stringify({
    query,
    variables: {
      login: username,
      from: from.toISOString(),
      to: now.toISOString()
    }
  })
});

if (!response.ok) {
  throw new Error("GitHub GraphQL request failed (" + response.status + "): " + await response.text());
}

const payload = await response.json();
if (payload.errors?.length) {
  throw new Error("GitHub GraphQL returned errors: " + JSON.stringify(payload.errors));
}

const user = payload.data?.user;
if (!user) {
  throw new Error("GitHub user not found: " + username);
}

const activity = user.contributionsCollection;
const calendar = activity.contributionCalendar;
const repositories = user.repositories;
const stars = repositories.nodes.reduce((total, repository) => total + repository.stargazerCount, 0);

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&apos;"
  })[character]);
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString("en-US");
}

const metrics = [
  { label: "CONTRIBUTIONS", value: calendar.totalContributions },
  { label: "COMMITS", value: activity.totalCommitContributions },
  { label: "PULL REQUESTS", value: activity.totalPullRequestContributions },
  { label: "ISSUES", value: activity.totalIssueContributions },
  { label: "REVIEWS", value: activity.totalPullRequestReviewContributions },
  { label: "PUBLIC REPOS", value: repositories.totalCount },
  { label: "PUBLIC STARS", value: stars }
];

const parts = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 390" width="1200" height="390" role="img" aria-labelledby="activity-title activity-desc">',
  '<title id="activity-title">ShadeX GitHub activity overview</title>',
  '<desc id="activity-desc">Live GitHub contribution calendar and public repository statistics for ' + escapeXml(username) + ' over the last 365 days.</desc>',
  '<defs>',
  '  <linearGradient id="activity-bg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#190B12"/><stop offset="1" stop-color="#10070C"/></linearGradient>',
  '  <linearGradient id="activity-edge"><stop stop-color="#F8F0F3"/><stop offset=".5" stop-color="#C77B9B"/><stop offset="1" stop-color="#701A3D"/></linearGradient>',
  '  <pattern id="activity-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#C77B9B" stroke-opacity=".045"/></pattern>',
  '</defs>',
  '<style>',
  '  .mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
  '  .serif{font-family:Georgia,"Iowan Old Style","Palatino Linotype","Times New Roman",serif}',
  '  .card{fill:#1B0A13;stroke:#701A3D;stroke-width:1.2}',
  '  .value{font-family:Georgia,"Iowan Old Style","Palatino Linotype","Times New Roman",serif;font-size:25px;fill:#F8F0F3}',
  '</style>',
  '<rect width="1200" height="390" rx="18" fill="url(#activity-bg)" stroke="#451126"/>',
  '<rect width="1200" height="390" rx="18" fill="url(#activity-grid)"/>',
  '<text class="mono" x="48" y="43" font-size="11" letter-spacing="3" fill="#C77B9B">GITHUB ACTIVITY / LAST 365 DAYS</text>',
  '<text class="serif" x="48" y="76" font-size="27" fill="#F8F0F3">Consistent work, measured in public.</text>'
];

const cardStart = 48;
const cardWidth = 150;
const cardGap = 15;
metrics.forEach((metric, index) => {
  const x = cardStart + index * (cardWidth + cardGap);
  parts.push(
    '<g>',
    '<rect class="card" x="' + x + '" y="96" width="' + cardWidth + '" height="76" rx="9"/>',
    '<text class="mono" x="' + (x + 13) + '" y="119" font-size="9" letter-spacing=".8" fill="#C77B9B">' + escapeXml(metric.label) + '</text>',
    '<text class="value" x="' + (x + 13) + '" y="153">' + escapeXml(formatNumber(metric.value)) + '</text>',
    '</g>'
  );
});

parts.push(
  '<text class="mono" x="48" y="207" font-size="10" letter-spacing="1.8" fill="#B6A3AC">DAILY CONTRIBUTIONS</text>',
  '<text class="mono" x="48" y="235" font-size="9" fill="#B6A3AC">SUN</text>',
  '<text class="mono" x="48" y="263" font-size="9" fill="#B6A3AC">TUE</text>',
  '<text class="mono" x="48" y="291" font-size="9" fill="#B6A3AC">THU</text>',
  '<text class="mono" x="48" y="319" font-size="9" fill="#B6A3AC">SAT</text>'
);

const palette = ["#1C0C15", "#451126", "#701A3D", "#A12556", "#E5B5C7"];
const cellSize = 10;
const cellGap = 4;
const gridX = 88;
const gridY = 222;

calendar.weeks.forEach((week, weekIndex) => {
  week.contributionDays.forEach(day => {
    const count = Number(day.contributionCount || 0);
    const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
    const x = gridX + weekIndex * (cellSize + cellGap);
    const y = gridY + Number(day.weekday) * (cellSize + cellGap);
    parts.push(
      '<rect x="' + x + '" y="' + y + '" width="' + cellSize + '" height="' + cellSize + '" rx="2.5" fill="' + palette[level] + '" stroke="#C77B9B" stroke-opacity=".12">',
      '<title>' + escapeXml(day.date) + ': ' + formatNumber(count) + ' contributions</title>',
      '</rect>'
    );
  });
});

const legendX = 935;
parts.push(
  '<text class="mono" x="' + legendX + '" y="232" font-size="10" letter-spacing="1.4" fill="#C77B9B">CONTRIBUTION KEY</text>',
  '<text class="mono" x="' + legendX + '" y="260" font-size="10" fill="#B6A3AC">Less</text>'
);
palette.forEach((color, index) => {
  parts.push('<rect x="' + (legendX + 38 + index * 18) + '" y="248" width="12" height="12" rx="2" fill="' + color + '"/>');
});
parts.push(
  '<text class="mono" x="' + (legendX + 142) + '" y="260" font-size="10" fill="#B6A3AC">More</text>',
  '<text class="mono" x="' + legendX + '" y="294" font-size="10" fill="#B6A3AC">Followers</text>',
  '<text class="serif" x="' + legendX + '" y="326" font-size="25" fill="#F8F0F3">' + formatNumber(user.followers.totalCount) + '</text>',
  '<path d="M48 350H1152" stroke="url(#activity-edge)" stroke-width="1.2"/>',
  '<text class="mono" x="48" y="373" font-size="9" letter-spacing="1.2" fill="#B6A3AC">SOURCE: GITHUB GRAPHQL API · UPDATED ' + escapeXml(now.toISOString().slice(0, 10)) + '</text>',
  '</svg>'
);

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, parts.join("\n"), "utf8");

console.log("Generated " + outputPath);
console.log(JSON.stringify({
  contributions: calendar.totalContributions,
  commits: activity.totalCommitContributions,
  pullRequests: activity.totalPullRequestContributions,
  issues: activity.totalIssueContributions,
  reviews: activity.totalPullRequestReviewContributions,
  publicRepositories: repositories.totalCount,
  publicStars: stars,
  contributionWeeks: calendar.weeks.length
}, null, 2));
