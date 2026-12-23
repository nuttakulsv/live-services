export const INTERVAL_MIN = 15;
export const WINDOW_DAYS = 90;
export const AVAILABILITY = 0.995;
export const FAST_MS = 1000;
export const FAST_SHARE = 0.95;

/** Bad checks we can afford in a full window. */
export const BUDGET = Math.floor(
  ((WINDOW_DAYS * 24 * 60) / INTERVAL_MIN) * (1 - AVAILABILITY) + 1e-9,
);

export const HEADER = 'time,service,result,status,ms,attempts,reason';

export const toLine = (c) =>
  [c.time, c.service, c.ok ? 'good' : 'bad', c.status, c.ms, c.attempts, c.reason ?? ''].join(',');

export function parse(csv) {
  return csv
    .split('\n')
    .filter((line) => line && line !== HEADER)
    .map((line) => {
      const [time, service, result, status, ms, attempts, reason] = line.split(',');
      return {
        time,
        service,
        ok: result === 'good',
        status: Number(status),
        ms: Number(ms),
        attempts: Number(attempts),
        reason,
      };
    });
}

/** Nearest rank, so the answer is always a value that was measured. */
export function percentile(values, p) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil(p * sorted.length) - 1)];
}

export function summarize(checks, now) {
  const since = now - WINDOW_DAYS * 86_400_000;
  const recent = checks.filter((c) => Date.parse(c.time) > since);
  const good = recent.filter((c) => c.ok);
  const bad = recent.length - good.length;
  const first = recent.length ? Date.parse(recent[0].time) : now;
  const expected = Math.floor((now - first) / (INTERVAL_MIN * 60_000)) + 1;
  const times = good.map((c) => c.ms);
  return {
    checks: recent.length,
    bad,
    availability: recent.length ? good.length / recent.length : null,
    budgetUsed: bad / BUDGET,
    p50: percentile(times, 0.5),
    p95: percentile(times, 0.95),
    fast: times.length ? times.filter((ms) => ms <= FAST_MS).length / times.length : null,
    // GitHub starts scheduled jobs late or not at all, so say how much was really watched.
    coverage: Math.min(1, recent.length / expected),
  };
}

/** Two checks in a row open or close an incident. One bad check only costs budget. */
export function incidentAction(checks, isOpen) {
  const lastTwo = checks.slice(-2);
  if (lastTwo.length < 2) return null;
  if (!isOpen && lastTwo.every((c) => !c.ok)) return 'open';
  if (isOpen && lastTwo.every((c) => c.ok)) return 'close';
  return null;
}
