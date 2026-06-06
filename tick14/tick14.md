# Tick 14 — Custom operators

> Run: `npm run tick14:example` · `npm run tick14:task`

## Concept
An operator is just a function `(source$) => result$` — the type `OperatorFunction<T, R>`.
`.pipe(op1, op2)` is literally `op2(op1(source$))`. Build your own by **composition** (pipe the
source through built-ins — preferred) or **from scratch** (`new Observable` subscribing to the source).

## Example (`example.ts`)
`multiplyBy(factor)` built by composition.

## Task (`task.ts`)
Write `runningAverage()` (scan `{sum, count}` → map to the mean). **Bonus:** rewrite it from scratch
with `new Observable`.

## Key insights
- From-scratch rules: state inside the callback is **per-subscription**; **return the source
  subscription** (or a downstream unsubscribe won't propagate → leak); **forward `error`/`complete`**
  yourself.
- We proved the leak live: without returning the subscription, a `take(2)` downstream stops the
  output but the source keeps ticking; returning it tears the source down.
- Composition handles teardown/errors/completion for free — prefer it.
