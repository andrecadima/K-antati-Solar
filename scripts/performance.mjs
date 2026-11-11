import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const results = [];
for (let i = 1; i <= 3; i++) {
  const path = "output/qa/round2/lighthouse-mobile-" + i + ".json";
  const child = spawnSync(
    process.execPath,
    [
      "node_modules/lighthouse/cli/index.js",
      "http://127.0.0.1:3102",
      "--chrome-path=/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "--chrome-flags=--headless --no-sandbox",
      "--only-categories=performance,accessibility,best-practices",
      "--output=json",
      "--output-path=" + path,
      "--quiet",
    ],
    { stdio: "inherit" },
  );
  if (child.status) process.exit(child.status);
  const r = JSON.parse(readFileSync(path));
  const v = {
    run: i,
    scores: Object.fromEntries(
      Object.entries(r.categories).map(([k, v]) => [k, v.score]),
    ),
    lcp: r.audits["largest-contentful-paint"].numericValue,
    tbt: r.audits["total-blocking-time"].numericValue,
    cls: r.audits["cumulative-layout-shift"].numericValue,
  };
  results.push(v);
  console.log(v);
}
const median = [...results].sort((a, b) => a.lcp - b.lcp)[1];
writeFileSync(
  "output/qa/round2/performance-summary.json",
  JSON.stringify({ results, median }, null, 2),
);
