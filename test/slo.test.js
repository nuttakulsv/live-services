import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { probe } from '../src/probe.js';
import { report } from '../src/report.js';
import { BUDGET, incidentAction, parse, percentile, summarize, toLine } from '../src/slo.js';

const NOW = Date.parse('2027-01-10T00:00:00Z');
const at = (minutesAgo, ok = true, ms = 100) => ({
  time: new Date(NOW - minutesAgo * 60_000).toISOString(),
  service: 'a',
  ok,
  status: ok ? 200 : 503,
  ms,
  attempts: ok ? 1 : 2,
  reason: ok ? '' : 'status',
});

test('the budget is half a percent of the checks in 90 days', () => assert.equal(BUDGET, 43));

test('a check survives being written and read', () => {
  assert.deepEqual(parse(`${toLine(at(5, false))}\n`), [at(5, false)]);
});

test('percentile returns a measured value', () => {
  assert.equal(percentile([4, 1, 3, 2], 0.5), 2);
  assert.equal(percentile([4, 1, 3, 2], 0.95), 4);
  assert.equal(percentile([], 0.5), null);
});

test('summary counts bad checks, slow checks and missing rounds', () => {
  // Five rounds were due in the last hour, and the one 15 minutes ago never ran.
  const s = summarize([at(60), at(45, false), at(30, true, 1500), at(0)], NOW);
  assert.equal(s.availability, 0.75);
  assert.equal(s.bad, 1);
  assert.equal(s.budgetUsed, 1 / 43);
  assert.equal(s.fast, 2 / 3);
  assert.equal(s.coverage, 0.8);
});

test('checks older than the window are ignored', () => {
  assert.equal(summarize([at(91 * 24 * 60, false), at(0)], NOW).bad, 0);
});

test('two checks in a row open and close an incident', () => {
  const [good, bad] = [at(0), at(0, false)];
  assert.equal(incidentAction([bad], false), null);
  assert.equal(incidentAction([good, bad], false), null);
  assert.equal(incidentAction([bad, bad], false), 'open');
  assert.equal(incidentAction([bad, bad], true), null);
  assert.equal(incidentAction([bad, good], true), null);
  assert.equal(incidentAction([good, good], true), 'close');
});

test('the badge turns red when a budget is spent, not on the first bad check', () => {
  const service = { id: 'a', name: 'A', url: 'https://a.example/x', expect: '' };
  assert.equal(report([service], [at(0)], NOW).badge.color, 'brightgreen');
  assert.equal(report([service], [at(15, false), at(0)], NOW).badge.color, 'brightgreen');
  const spent = Array.from({ length: BUDGET + 1 }, (_, i) => at(15 * (BUDGET - i), false));
  assert.equal(report([service], spent, NOW).badge.color, 'red');
});

test('probe needs the right answer, not only a 200, and tries twice', async (t) => {
  let calls = 0;
  const server = createServer((req, res) => {
    calls++;
    if (req.url === '/flaky' && calls === 1) res.statusCode = 500;
    res.end('hello');
  });
  await new Promise((done) => server.listen(0, done));
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;
  const run = (path, expect) => probe({ id: 'a', url: base + path, expect }, 1);

  const flaky = await run('/flaky', 'hello');
  assert.deepEqual([flaky.ok, flaky.attempts], [true, 2]);
  const good = await run('/', 'hello');
  assert.deepEqual([good.ok, good.attempts], [true, 1]);
  const wrong = await run('/', 'bye');
  assert.deepEqual([wrong.ok, wrong.status, wrong.reason], [false, 200, 'wrong answer']);
});
