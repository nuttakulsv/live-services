import { setTimeout as sleep } from 'node:timers/promises';

const TIMEOUT_MS = 10_000;

async function attempt({ url, expect }) {
  const started = performance.now();
  let status = 0;
  let reason;
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'user-agent': 'live-services-check' },
    });
    status = res.status;
    const body = await res.text();
    if (!res.ok) reason = 'status';
    else if (!body.includes(expect)) reason = 'wrong answer';
  } catch (err) {
    reason = err.name === 'TimeoutError' ? 'timeout' : 'no connection';
  }
  return { ok: !reason, status, reason, ms: Math.round(performance.now() - started) };
}

/** A check is bad when two attempts fail. The recorded time is always the first attempt's. */
export async function probe(service, retryAfterMs = 20_000) {
  const time = new Date().toISOString();
  const first = await attempt(service);
  if (first.ok) return { time, service: service.id, ...first, attempts: 1 };
  await sleep(retryAfterMs);
  const second = await attempt(service);
  return { time, service: service.id, ...second, ms: first.ms, attempts: 2 };
}

export const reachable = async (url) =>
  fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) }).then(
    () => true,
    () => false,
  );
