import { execFileSync } from 'node:child_process';
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { probe, reachable } from './probe.js';
import { report } from './report.js';
import { HEADER, WINDOW_DAYS, incidentAction, parse, toLine } from './slo.js';

const services = JSON.parse(readFileSync('services.json', 'utf8'));
const dataDir = process.env.DATA_DIR ?? 'data';
const checksDir = join(dataDir, 'checks');
mkdirSync(checksDir, { recursive: true });

const round = await Promise.all(services.map((s) => probe(s)));
for (const c of round) console.log(toLine(c));

if (round.every((c) => !c.ok) && !(await reachable('https://example.com'))) {
  console.log('Nothing is reachable from here, example.com included. This round is not counted.');
  process.exit(0);
}

const today = join(checksDir, `${round[0].time.slice(0, 10)}.csv`);
if (!existsSync(today)) writeFileSync(today, `${HEADER}\n`);
appendFileSync(today, round.map((c) => `${toLine(c)}\n`).join(''));

const checks = readdirSync(checksDir)
  .filter((f) => f.endsWith('.csv'))
  .sort()
  .slice(-WINDOW_DAYS - 1)
  .flatMap((f) => parse(readFileSync(join(checksDir, f), 'utf8')));
const { markdown, badge } = report(services, checks, Date.now());
writeFileSync(join(dataDir, 'README.md'), markdown);
writeFileSync(join(dataDir, 'badge.json'), `${JSON.stringify(badge)}\n`);

if (process.env.GITHUB_ACTIONS) updateIncidents();

function gh(...args) {
  return execFileSync('gh', args, { encoding: 'utf8' });
}

function updateIncidents() {
  const open = JSON.parse(
    gh('issue', 'list', '--label', 'incident', '--state', 'open', '--json', 'number,title'),
  );
  for (const s of services) {
    const own = checks.filter((c) => c.service === s.id);
    const title = `${s.name} is down`;
    const issue = open.find((i) => i.title === title);
    const action = incidentAction(own, !!issue);
    const lastTwo = own.slice(-2);
    if (action === 'open') {
      const lines = lastTwo.map(
        (c) => `- ${c.time}: ${c.reason}, HTTP status ${c.status || 'none'}`,
      );
      const body = `Two checks in a row failed.\n\n${lines.join('\n')}\n\nChecked URL: ${s.url}\n\nNext step: [runbook](https://github.com/nuttakulsv/live-services/blob/main/docs/runbook.md).`;
      gh('issue', 'create', '--label', 'incident', '--title', title, '--body', body);
    } else if (action === 'close') {
      const body = `Two checks in a row passed. First good check: ${lastTwo[0].time}.`;
      gh('issue', 'close', String(issue.number), '--comment', body);
    }
  }
}
