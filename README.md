# Service levels

Updated 2026-12-27 02:19 UTC. Day 4 of the first 90-day window.

| Service | Availability | Bad checks | Budget used | p50 | p95 | Under 1 s | Checks | Coverage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [CosmoDex](https://cosmodex.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 803 ms | 1211 ms | 80.0% | 20 | 5% |
| [Infra Toybox](https://infra-toybox.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 216 ms | 343 ms | 100.0% | 20 | 5% |
| [FairBill](https://fairbill.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 221 ms | 333 ms | 100.0% | 20 | 5% |
| [UnitPrice](https://unitprice.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 250 ms | 369 ms | 100.0% | 20 | 5% |
| [DateClear](https://dateclear.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 314 ms | 466 ms | 100.0% | 20 | 5% |
| [ShelfDays](https://shelfdays.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 244 ms | 371 ms | 100.0% | 20 | 5% |

Objectives over 90 days: 99.5% of checks are good, and 95% of good checks finish within 1 s. The budget is 43 bad checks per service. Coverage is the share of the planned checks, one every 15 minutes, that GitHub really ran.

Raw checks are in [checks](checks), one file per day. [How this is measured](https://github.com/nuttakulsv/live-services#how-it-is-measured).
