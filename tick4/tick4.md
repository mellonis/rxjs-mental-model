# Tick 4 — Higher-order observables: `switchMap` / `mergeMap`

> Run: `npm run tick4:example` · `npm run tick4:task`

## Concept
When each value triggers *another* async operation, `map` alone yields `Observable<Observable<X>>`.
**Flattening** operators subscribe to the inner one for you:

| Operator | Policy |
|---|---|
| `mergeMap` | run all inner streams concurrently, keep everything |
| `switchMap` | keep only the **latest**; cancel the previous |
| `concatMap` | queue inner streams, run in order |
| `exhaustMap` | ignore new ones while one is still running |

## Example (`example.ts`)
`mergeMap` over three terms — keeps **all** results.

## Task (`task.ts`)
Use the operator that **cancels** superseded requests so only the last term's result survives
(`result: rxjs`).

## Key insights
- `switchMap` = "only the latest matters; cancel the rest" — type-ahead search, route changes.
- `mergeMap` = "run them all, keep everything" — independent uploads. Same shape, opposite policy.
- `concatMap` preserves order (queue); `exhaustMap` ignores new work while one is in flight
  (e.g. a submit button you don't want double-fired).
