# Error budget policy

Each service can afford 43 bad checks in 90 days. This page says what happens as that runs out, so the decision is not made in the middle of an outage.

| Budget used | What changes                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------ |
| Under 50%   | Nothing. Ship features.                                                                          |
| 50% to 100% | The next change to that service has to remove a cause of failure.                                |
| Over 100%   | No new features on that service until it is back under. Fixes and security updates still go out. |

One incident that uses more than 20% of a budget (9 bad checks, a bit over two hours) gets a [postmortem](postmortems/README.md), even if the cause was Cloudflare. "The provider was down" explains the outage. It does not explain why we had no answer to it.

If the speed objective is missed, the same rule as "50% to 100%" applies.

An objective is not lowered because it was missed. It can change once per window, with the reason written in the pull request.
