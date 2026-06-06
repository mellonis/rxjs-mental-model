# Tick 8 — Error handling: `catchError`, `retry`

> Run: `npm run tick8:example` · `npm run tick8:task`

## Concept
An error is **terminal** — it stops the stream (no more `next`/`complete`) and travels to the
`error` handler. Recover *inside* the pipe:
- `catchError((err) => fallback$)` catches errors from operators **above** it and **replaces** the
  dead stream with the Observable you return (`of(default)`, or `EMPTY` to just complete). It does
  **not** resume the original.
- `retry(n)` resubscribes the source on error, up to `n` times.

## Example (`example.ts`)
Throw at `2` → caught → `-1` (note `3` is never reached).

## Task (`task.ts`)
Parse a list, recover the bad item with `of(-1)` → `10, 20, -1, done`. **Bonus:** make it resilient
with `mergeMap` + an inner `catchError(() => EMPTY)` → `10, 20, 40`.

## Key insights
- A throw inside an operator becomes the stream's **error** notification and ends it — `'40'` is
  never reached because the source already terminated.
- **Blast-radius rule:** `catchError` *inside* the per-item inner pipe = per-item recovery; *outside*
  = one failure aborts the whole stream.
- Always pass an `error` handler to `subscribe`, or RxJS rethrows it as an unhandled error.
