# Tick 11 — `scan` vs `reduce`

> Run: `npm run tick11:example` · `npm run tick11:task`

## Concept
Both accumulate with `(acc, value) => newAcc` + a seed, like `Array.reduce`. The difference is
*when* they emit: `scan` emits the **running** accumulator on **every** value; `reduce` emits **only
the final** value, once the source **completes**.

## Example (`example.ts`)
`scan` running sum → `1, 3, 6, 10`.

## Task (`task.ts`)
`reduce` the same numbers → a single `10` (emitted at completion).

## Key insights
- `reduce` (and `toArray`/`last`/`count`) emit **nothing** on a source that never completes — use
  `scan` for a running result on an endless stream.
- `reduce` emits its one value in the same frame as completion.
- `scan` is the idiomatic state container — a Redux-style reducer in one line.
