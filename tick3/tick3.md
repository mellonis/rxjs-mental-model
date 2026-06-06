# Tick 3 — Async streams: `interval`, `take`, `tap`

> Run: `npm run tick3:example` · `npm run tick3:task`

## Concept
- `interval(ms)` emits `0, 1, 2, …` every `ms` and **never completes on its own**.
- `take(n)` passes the first `n` values then **completes** — which is what stops the `interval`.
- `tap(fn)` runs a side effect (logging) and passes the value through **unchanged**. Not for transforming.

## Example (`example.ts`)
`interval(1000)` → `tap` (peek) → `take(3)` → `0, 1, 2`, then `done`.

## Task (`task.ts`)
`interval(500)` → take first 6 → keep evens → `` `value: ${n}` `` → log + `"complete!"`.

## Key insights
- **Operator order changes *what gets counted*:** `take(6)` before `filter` counts 6 *source*
  emissions (`0–5`); after `filter` it counts 6 *survivors* and runs much longer.
- Independent subscriptions run **concurrently**, so their console output interleaves — which is why
  this repo runs the example and the task as separate programs.
