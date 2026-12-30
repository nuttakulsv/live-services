# Service levels

Updated 2026-12-30 02:59 UTC. Day 7 of the first 90-day window.

| Service | Availability | Bad checks | Budget used | p50 | p95 | Under 1 s | Checks | Coverage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [CosmoDex](https://cosmodex.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 800 ms | 1801 ms | 74.2% | 31 | 5% |
| [Infra Toybox](https://infra-toybox.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 216 ms | 472 ms | 100.0% | 31 | 5% |
| [FairBill](https://fairbill.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 221 ms | 351 ms | 100.0% | 31 | 5% |
| [UnitPrice](https://unitprice.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 250 ms | 433 ms | 100.0% | 31 | 5% |
| [DateClear](https://dateclear.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 314 ms | 610 ms | 100.0% | 31 | 5% |
| [ShelfDays](https://shelfdays.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 241 ms | 396 ms | 100.0% | 31 | 5% |

Objectives over 90 days: 99.5% of checks are good, and 95% of good checks finish within 1 s. The budget is 43 bad checks per service. Coverage is the share of the planned checks, one every 15 minutes, that GitHub really ran.

Raw checks are in [checks](checks), one file per day. [How this is measured](https://github.com/nuttakulsv/live-services#how-it-is-measured).
