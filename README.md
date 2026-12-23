# live-services

Service levels, error budgets and incident records for six public services I run on Cloudflare Workers. Checked every 15 minutes, with the raw data in the open.

[![Lowest availability](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fnuttakulsv%2Flive-services%2Fdata%2Fbadge.json)](https://github.com/nuttakulsv/live-services/tree/data)
[![CI](https://github.com/nuttakulsv/live-services/actions/workflows/ci.yml/badge.svg)](https://github.com/nuttakulsv/live-services/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[Current numbers](https://github.com/nuttakulsv/live-services/tree/data)** · [Incidents](https://github.com/nuttakulsv/live-services/issues?q=label%3Aincident) · [Runbook](docs/runbook.md) · [Error budget policy](docs/error-budget-policy.md)

Measuring started on 23 December 2026, so the first 90-day window ends on 23 March 2027. Until then the numbers cover a shorter period, and the report says which day it is.

## Objectives

| What         | Objective over 90 days               | Room for failure                                     |
| ------------ | ------------------------------------ | ---------------------------------------------------- |
| Availability | 99.5% of checks are good             | 43 bad checks per service, about 10 hours 45 minutes |
| Speed        | 95% of good checks finish within 1 s | 1 in 20                                              |

99.5% was picked, not derived from user needs. These are free services with one person on call, who sleeps. A stricter number would promise a night shift that does not exist. It gets reviewed when the first window ends.

## How it is measured

- A check calls a real endpoint and looks for the right answer in it. FairBill has to split $100 three ways and return 33.34. A health endpoint can say OK while the feature is broken.
- When an attempt fails, a second one follows 20 seconds later. The check is bad only if both fail. The recorded time is always the first attempt's, so a slow first try is not hidden.
- Two bad checks in a row open an [incident issue](https://github.com/nuttakulsv/live-services/issues?q=label%3Aincident). Two good ones close it. A single bad check only costs budget.
- If all six services fail and example.com does too, the problem is on the checking side and the round is not counted. The six share one Cloudflare account and can really go down together, so that alone is not a reason to ignore it.
- Results go to the [`data` branch](https://github.com/nuttakulsv/live-services/tree/data), one CSV file per day.

## What it cannot see

- Outages shorter than 15 minutes, if they fall between two checks.
- What users in Thailand see. The checks come from GitHub's machines, wherever those are.
- Anything while GitHub is not running scheduled jobs. It starts them late and sometimes skips them. The coverage column shows how many of the planned checks ran.
- Real traffic. These are probes, not user requests, so the numbers say "it worked when we asked", not "99.5% of users were happy".

## Why not a monitoring service

Three things mattered: no server to look after, history that stays public, and rules that can be read and tested. A scheduled GitHub Action does all three with no dependencies. The price is late runs and coarse resolution, which is fine for a 99.5% objective and would not be for 99.95%, where the 90-day budget is about an hour. For monitoring client sites with fast alerts I use a real server: [uptime-monitor](https://github.com/nuttakulsv/uptime-monitor).

## Use it for your own services

Fork it, edit [services.json](services.json), and create an empty `data` branch and an `incident` label. The objectives are at the top of [src/slo.js](src/slo.js). Run one round locally with `npm run check`; Node 22 or newer, nothing to install.

## License

[MIT](LICENSE)
