# Tick 1 — Observable, Observer, Subscription

> Run: `npm run tick1:example` (demo) · `npm run tick1:task` (exercise)

## Concept
An **Observable** is a *lazy* producer of values — nothing runs until you `.subscribe()`. You
subscribe with an **Observer**: `{ next, error, complete }`. `next(v)` fires once per value;
`error(e)` or `complete()` fires once and **terminates** the stream (anything emitted after is
ignored). `.subscribe()` returns a **Subscription** — call `.unsubscribe()` to stop early.

Mental contrast with a Promise: a Promise resolves to **one** value and runs eagerly; an Observable
emits **many** values and runs lazily, per subscriber.

## Example (`example.ts`)
`example$` emits `'hello'`, `'world'`, completes, then a trailing `next('ignored')` that is dropped
because the stream already completed.

## Task (`task.ts`)
Build `numbers$` that emits `1, 2, 3` then completes; log the **square** of each value (`1, 4, 9`);
log `"finished"` on complete. No operators — just `next`/`complete`.

## Key insights
- **Lazy:** delete the `.subscribe(...)` and nothing happens. Subscribe twice and the producer body
  runs **twice** — each subscription is an independent execution.
- After `complete()`/`error()`, any further `next()` is silently dropped.
- Squaring inside `next` works, but transforming in the consumer doesn't compose. Operators (Tick 2)
  are the scalable way to transform.
