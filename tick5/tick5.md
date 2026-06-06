# Tick 5 — Subjects & hot vs cold

> Run: `npm run tick5:example` · `npm run tick5:task`

## Concept
- **Cold**: the producer is created *per subscriber* — each gets its own independent run
  (`of`, `from`, `interval`, HTTP).
- **Hot**: the producer is shared — subscribers see the same emissions live; subscribe late and you
  miss earlier values.

A **Subject** is both an Observer and an Observable: push with `.next()`, and it **multicasts** to
all current subscribers. Variants differ in memory for late subscribers:

| Type | Late-subscriber memory |
|---|---|
| `Subject` | none |
| `BehaviorSubject(seed)` | replays the **latest** value |
| `ReplaySubject(n)` | replays the last `n` |

## Example (`example.ts`)
A cold observable gives two subscribers **different** random numbers; a `Subject` multicasts the
**same** values to both.

## Task (`task.ts`)
Plain `Subject`: A sees `first` + `second`; B (subscribed after `first`) sees only `second`.

## Key insights
- A plain `Subject` has **no memory** — a late subscriber misses everything emitted before it joined.
- `BehaviorSubject` replays its **current/latest** value, *not* the seed: subscribe a third listener
  after `.next('second')` and it receives `'second'`, proving "latest", not `'first'`.
- Turning cold into hot is exactly what Subjects (and `share`/`shareReplay`, Tick 10) do.
