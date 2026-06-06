# Tick 7 — `withLatestFrom` & `zip`

> Run: `npm run tick7:example` · `npm run tick7:task`

## Concept
- `zip(a$, b$)` — pair strictly **by index** (1st-with-1st, …). Waits for both; unmatched extras are
  dropped.
- `withLatestFrom(other$)` — the stream you call it **on** is the *trigger*: it emits **only when the
  trigger fires**, attaching `other$`'s latest value as a snapshot.

## Example (`example.ts`)
`zip(letters$, nums$)` → `a 1, b 2, c 3` (the unmatched `4` is dropped).

## Task (`task.ts`)
`save$` is the trigger, `value$` the context → `save -> 2`, `save -> 3`.

## Key insights
- `withLatestFrom` reacts **only to the trigger**; the other stream just updates a snapshot.
- `combineLatest` reacts to **anyone** — the same sequence would print more lines (every `value$`
  change). Save-button + current-form-state is the canonical `withLatestFrom` case.
