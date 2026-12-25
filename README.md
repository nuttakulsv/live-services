# Service levels

Updated 2026-12-25 04:09 UTC. Day 2 of the first 90-day window.

| Service | Availability | Bad checks | Budget used | p50 | p95 | Under 1 s | Checks | Coverage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [CosmoDex](https://cosmodex.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 835 ms | 1399 ms | 63.6% | 11 | 6% |
| [Infra Toybox](https://infra-toybox.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 210 ms | 343 ms | 100.0% | 11 | 6% |
| [FairBill](https://fairbill.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 228 ms | 333 ms | 100.0% | 11 | 6% |
| [UnitPrice](https://unitprice.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 257 ms | 345 ms | 100.0% | 11 | 6% |
| [DateClear](https://dateclear.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 314 ms | 466 ms | 100.0% | 11 | 6% |
| [ShelfDays](https://shelfdays.nuttakul-sv.workers.dev) | 100.00% | 0 | 0% | 249 ms | 396 ms | 100.0% | 11 | 6% |

Objectives over 90 days: 99.5% of checks are good, and 95% of good checks finish within 1 s. The budget is 43 bad checks per service. Coverage is the share of the planned checks, one every 15 minutes, that GitHub really ran.

Raw checks are in [checks](checks), one file per day. [How this is measured](https://github.com/nuttakulsv/live-services#how-it-is-measured).
