# Runbook

For an open issue with the `incident` label.

## 1. Is it real?

Open the checked URL from the issue in a browser, and once more from a phone on mobile data. If both work, wait for the next check before doing anything.

## 2. One service or all of them?

- **All six:** look at [Cloudflare's status page](https://www.cloudflarestatus.com) and the account's Workers usage. They share one account, so a plan limit hits all of them at once.
- **One:** most likely its last deployment. Go to step 3.

The reason in the issue helps:

| Reason                     | Usually means                                                       |
| -------------------------- | ------------------------------------------------------------------- |
| `status`, 5xx              | The code throws, or a Workers limit was hit                         |
| `status`, 429              | Rate limiting. Check whether it is our own rule                     |
| `wrong answer`             | The service runs, but the feature is broken or its response changed |
| `timeout`, `no connection` | DNS, routing or a Worker that hangs                                 |

## 3. Stop the damage first

If something was deployed shortly before the first bad check, roll back before looking for the cause. In the service's repository:

```bash
npx wrangler deployments list
npx wrangler rollback
npx wrangler tail        # live errors, if rolling back did not help
```

If the response changed on purpose, the service is fine and [services.json](../services.json) is out of date.

## 4. Afterwards

Comment on the issue with the cause and the fix. Check the [policy](error-budget-policy.md) to see whether it needs a postmortem.
