# Tick 16 — Capstone: `backoffWithJitter()` retry operator

> Run: `npm run tick16:example` · `npm run tick16:task`

## Concept
A real, reusable operator combining custom operators (Tick 14), `retry` (Tick 8) and `timer`
(Tick 3). `retry({ count, delay })`'s `delay` returns an Observable; emitting from it triggers a
**resubscribe**, so `timer(wait)` means "wait, then try again".

## Task (`task.ts`)
Implement `backoffWithJitter<T>(opts?): OperatorFunction<T, T>`: capped exponential backoff with
jitter, a `shouldRetry` opt-out, and a retry ceiling. Verify both success-after-retries and the
give-up path.

## Key insights
- `throwError(() => err)` forwards the **Error** itself — `err.message` would send a *string*, so a
  downstream `e.message` would be `undefined`.
- `count: N` = N retries = **N+1** total attempts.
- **Jitter is a real decision:** *full* jitter (`random × backoff`) de-correlates clients best
  (anti "thundering herd"); *centered* (`backoff ± ratio`, used here) is more schedule-predictable
  but spreads less; *equal* (`backoff/2 + random × backoff/2`) guarantees a minimum wait. See AWS's
  "Exponential Backoff and Jitter".
- `retry` is resubscribe-on-**error**; for poll-until-condition use `timer` + `switchMap` +
  `takeWhile` instead.
