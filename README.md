# Service levels

Updated 2026-12-23 15:39 UTC. Day 1 of the first 90-day window.

| Service | Availability | Bad checks | Budget used | p50 | p95 | Under 1 s | Checks | Coverage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [CosmoDex](https://cosmodex.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 884 ms | 1399 ms | 50.0% | 4 | 11% |
| [Infra Toybox](https://infra-toybox.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 210 ms | 343 ms | 100.0% | 4 | 11% |
| [FairBill](https://fairbill.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 209 ms | 300 ms | 100.0% | 4 | 11% |
| [UnitPrice](https://unitprice.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 189 ms | 345 ms | 100.0% | 4 | 11% |
| [DateClear](https://dateclear.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 367 ms | 466 ms | 100.0% | 4 | 11% |
| [ShelfDays](https://shelfdays.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 338 ms | 371 ms | 100.0% | 4 | 11% |

Objectives over 90 days: 99.5% of checks are good, and 95% of good checks finish within 1 s. The budget is 43 bad checks per service. Coverage is the share of the planned checks, one every 15 minutes, that GitHub really ran.

Raw checks are in [checks](checks), one file per day. [How this is measured](https://github.com/nuttakulsv/live-services#how-it-is-measured).
