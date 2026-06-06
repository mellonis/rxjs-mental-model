# Tick 6 — Combination operators: `merge`, `combineLatest`

> Run: `npm run tick6:example` · `npm run tick6:task`

## Concept
- `merge(a$, b$)` — interleave: forward each value as it arrives. No pairing.
- `combineLatest([a$, b$])` — whenever **any** source emits, emit an array of each source's
  **latest** value. It emits **nothing** until *every* source has emitted at least once.

## Example (`example.ts`)
`merge` of two Subjects — values interleave in arrival order.

## Task (`task.ts`)
`combineLatest` over two `BehaviorSubject`s as a live "full name": `Ada Lovelace` → `Ada Byron` →
`Augusta Byron`.

## Key insights
- It emits **immediately** here because both `BehaviorSubject`s are pre-seeded (every source has a
  value at subscribe). With plain `Subject`s it would stay silent until both had fired once.
- `combineLatest` emits a **positional array** — read it back by position (order in = order out),
  not by name.
