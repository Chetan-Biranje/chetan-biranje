#!/usr/bin/env node
/**
 * Generate a GitHub-style contribution heatmap from the public GraphQL calendar.
 * The SVG contains real counts, daily tooltips, summary metrics and a subtle
 * animated sweep. No dependencies or third-party services are required.
 */
import fs from "node:fs";
import path from "node:path";

const login = process.env.GH_USERNAME || "Chetan-Biranje";
const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const output = process.env.OUTPUT_PATH || "assets/shadex-v3/contribution-heatmap.svg";

if (!token) throw new Error("GH_TOKEN or GITHUB_TOKEN is required");

const query = "query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }";

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Authorization: "bearer " + token,
    "Content-Type": "application/json",
    "User-Agent": "ShadeX-Contribution-Heatmap"
  },
  body: JSON.stringify({ query, variables: { login } })
});
if (!response.ok) throw new Error("GitHub GraphQL returned " + response.status + ": " + await response.text());
const payload = await response.json();
if (payload.errors?.length) throw new Error(JSON.stringify(payload.errors));

const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar?.weeks?.length) throw new Error("No public contribution calendar returned for " + login);

const days = calendar.weeks.flatMap((week) => week.contributionDays);
const visibleDays = days.slice(-371);
const recentYear = days.slice(-365);
const activeDays = recentYear.filter((day) => day.contributionCount > 0).length;
const total = recentYear.reduce((sum, day) => sum + day.contributionCount, 0);
let longest = 0;
let streak = 0;
let previousDate = null;
for (const day of recentYear) {
  const current = new Date(day.date + "T00:00:00Z");
  const consecutive = previousDate && (current - previousDate) === 86400000;
  streak = day.contributionCount > 0 ? (consecutive ? streak + 1 : 1) : 0;
  longest = Math.max(longest, streak);
  previousDate = current;
}
const busiest = recentYear.reduce((best, day) =>
  !best || day.contributionCount > best.contributionCount ? day : best, null);

const colors = {
  NONE: "#1C0C15",
  FIRST_QUARTILE: "#451126",
  SECOND_QUARTILE: "#701A3D",
  THIRD_QUARTILE: "#A12556",
  FOURTH_QUARTILE: "#E5B5C7"
};
const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
}[ch]));
const x0 = 122;
const y0 = 190;
const cell = 15;
const gap = 4;
const step = cell + gap;
const xFor = (column) => x0 + column * step;
const yFor = (row) => y0 + row * step;
const start = visibleDays.length === 371 ? 0 : 371 - visibleDays.length;

let cells = "";
let monthLabels = "";
let lastMonth = "";
visibleDays.forEach((day, index) => {
  const col = Math.floor(index / 7) + start / 7;
  const row = index % 7;
  const level = day.contributionLevel || "NONE";
  const color = colors[level] || (day.contributionCount > 0 ? "#701A3D" : colors.NONE);
  const x = xFor(col);
  const y = yFor(row);
  cells += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell +
    '" rx="3" fill="' + color + '"><title>' + esc(day.date) + ": " +
    day.contributionCount + (day.contributionCount === 1 ? " contribution" : " contributions") +
    '</title></rect>\n';
  const month = day.date.slice(0, 7);
  if (row === 0 && month !== lastMonth) {
    monthLabels += '<text x="' + x + '" y="174" font-family="ui-monospace,monospace" font-size="11" fill="#B6A3AC">' +
      esc(new Date(day.date + "T00:00:00Z").toLocaleString("en", { month: "short", timeZone: "UTC" })) +
      '</text>\n';
    lastMonth = month;
  }
});

const busiestLabel = busiest
  ? new Date(busiest.date + "T00:00:00Z").toLocaleDateString("en", { day: "2-digit", month: "short", timeZone: "UTC" })
  : "—";
const updated = new Date().toISOString().slice(0, 10);
const svg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 410" width="1200" height="410" role="img" aria-labelledby="hm-title hm-desc">
<title id="hm-title">ShadeX GitHub contribution activity</title>
<desc id="hm-desc">\${total} contributions in the last 365 days, \${activeDays} active days, longest streak \${longest} days. Updated \${updated}.</desc>
<defs>
 <linearGradient id="hm-bg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#190B12"/><stop offset="1" stop-color="#10070C"/></linearGradient>
 <radialGradient id="hm-light"><stop stop-color="#701A3D" stop-opacity=".5"/><stop offset="1" stop-color="#451126" stop-opacity="0"/></radialGradient>
 <filter id="hm-glow"><feGaussianBlur stdDeviation="4"/></filter>
</defs>
<style>
 .serif{font-family:Georgia,'Times New Roman',serif}
 .mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
 .fade{animation:fade 1.2s ease both}
 @keyframes fade{from{opacity:0}to{opacity:1}}
 @media(prefers-reduced-motion:reduce){.fade{animation:none}.motion{display:none}}
</style>
<rect width="1200" height="410" rx="20" fill="url(#hm-bg)" stroke="#451126"/>
<rect width="1200" height="410" rx="20" fill="url(#hm-light)"/>
<g class="fade">
 <text class="mono" x="54" y="52" font-size="11" letter-spacing="2.5" fill="#C77B9B">COMMIT LOG · REAL GITHUB ACTIVITY</text>
 <text class="serif" x="52" y="100" font-size="29" fill="#F8F0F3">A year of building, <tspan font-style="italic" fill="#E5B5C7">one square</tspan> at a time.</text>
 <g transform="translate(660 35)"><text class="mono" font-size="10" letter-spacing="1.6" fill="#C77B9B">CONTRIBUTIONS</text><text class="serif" y="43" font-size="35" fill="#F8F0F3">\${total.toLocaleString("en")}</text><text class="mono" y="61" font-size="10" fill="#B6A3AC">last 365 days</text></g>
 <g transform="translate(805 35)"><text class="mono" font-size="10" letter-spacing="1.6" fill="#C77B9B">ACTIVE DAYS</text><text class="serif" y="43" font-size="35" fill="#F8F0F3">\${activeDays}</text><text class="mono" y="61" font-size="10" fill="#B6A3AC">of 365 days</text></g>
 <g transform="translate(940 35)"><text class="mono" font-size="10" letter-spacing="1.6" fill="#C77B9B">LONGEST STREAK</text><text class="serif" y="43" font-size="35" fill="#F8F0F3">\${longest}</text><text class="mono" y="61" font-size="10" fill="#B6A3AC">consecutive days</text></g>
 <g transform="translate(1080 35)"><text class="mono" font-size="10" letter-spacing="1.6" fill="#C77B9B">BUSIEST</text><text class="serif" y="43" font-size="26" fill="#F8F0F3">\${busiest?.contributionCount ?? 0}</text><text class="mono" y="61" font-size="10" fill="#B6A3AC">\${busiestLabel}</text></g>
</g>
<g class="mono" font-size="10" fill="#B6A3AC" text-anchor="end"><text x="105" y="222">Mon</text><text x="105" y="260">Wed</text><text x="105" y="298">Fri</text></g>
\${monthLabels}
\${cells}
<g class="mono" font-size="10" fill="#B6A3AC"><text x="122" y="350">Less</text><rect x="158" y="338" width="14" height="14" rx="3" fill="#1C0C15"/><rect x="178" y="338" width="14" height="14" rx="3" fill="#451126"/><rect x="198" y="338" width="14" height="14" rx="3" fill="#701A3D"/><rect x="218" y="338" width="14" height="14" rx="3" fill="#A12556"/><rect x="238" y="338" width="14" height="14" rx="3" fill="#E5B5C7"/><text x="262" y="350">More</text></g>
<g class="motion" transform="translate(122 370)">
 <path d="M0 0H950" stroke="#701A3D" stroke-opacity=".45"/>
 <g transform="translate(0 0)">
  <path d="M-12 0L0 -7L12 0L0 7Z" fill="#F8F0F3" stroke="#C77B9B" stroke-width="1.5"/>
  <path d="M-3 0L-14 9L-2 5L4 5L14 9L3 0" fill="#C77B9B"/>
  <path d="M-2 8L0 17L2 8" fill="#E5B5C7"><animate attributeName="opacity" values=".3;1;.3" dur=".35s" repeatCount="indefinite"/></path>
  <animateTransform attributeName="transform" type="translate" values="0 0;950 0;0 0" dur="18s" repeatCount="indefinite"/>
 </g>
</g>
<text class="mono" x="1145" y="393" text-anchor="end" font-size="10" fill="#B6A3AC">SOURCE: GITHUB CONTRIBUTION CALENDAR · UPDATED \${updated}</text>
</svg>\`;
const destination = path.resolve(output);
fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, svg, "utf8");
console.log("Generated " + destination + " for " + login + ": " + total + " contributions.");
