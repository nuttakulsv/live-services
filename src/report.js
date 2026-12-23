import {
  AVAILABILITY,
  BUDGET,
  FAST_MS,
  FAST_SHARE,
  INTERVAL_MIN,
  WINDOW_DAYS,
  summarize,
} from './slo.js';

const percent = (n, digits = 2) => (n === null ? 'n/a' : `${(n * 100).toFixed(digits)}%`);
const ms = (n) => (n === null ? 'n/a' : `${n} ms`);

export function report(services, checks, now) {
  const rows = services.map((s) => ({
    ...s,
    ...summarize(
      checks.filter((c) => c.service === s.id),
      now,
    ),
  }));
  const days = checks.length ? (now - Date.parse(checks[0].time)) / 86_400_000 : 0;
  const markdown = `# Service levels

Updated ${new Date(now).toISOString().slice(0, 16).replace('T', ' ')} UTC. Day ${Math.min(WINDOW_DAYS, Math.floor(days) + 1)} of the first ${WINDOW_DAYS}-day window.

| Service | Availability | Bad checks | Budget used | p50 | p95 | Under ${FAST_MS / 1000} s | Checks | Coverage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
${rows
  .map(
    (r) =>
      `| [${r.name}](${new URL(r.url).origin}) | ${percent(r.availability)} | ${r.bad} | ${percent(r.budgetUsed, 0)} | ${ms(r.p50)} | ${ms(r.p95)} | ${percent(r.fast, 1)} | ${r.checks} | ${percent(r.coverage, 0)} |`,
  )
  .join('\n')}

Objectives over ${WINDOW_DAYS} days: ${percent(AVAILABILITY, 1)} of checks are good, and ${percent(FAST_SHARE, 0)} of good checks finish within ${FAST_MS / 1000} s. The budget is ${BUDGET} bad checks per service. Coverage is the share of the planned checks, one every ${INTERVAL_MIN} minutes, that GitHub really ran.

Raw checks are in [checks](checks), one file per day. [How this is measured](https://github.com/nuttakulsv/live-services#how-it-is-measured).
`;
  const lowest = Math.min(...rows.map((r) => r.availability ?? 1));
  const badge = {
    schemaVersion: 1,
    label: 'lowest availability, 90 days',
    message: percent(lowest),
    color: rows.some((r) => r.bad > BUDGET) ? 'red' : 'brightgreen',
  };
  return { markdown, badge };
}
