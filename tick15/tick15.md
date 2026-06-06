# Tick 15 — Schedulers (when work runs)

> Run: `npm run tick15:example` · `npm run tick15:task`

## Concept
RxJS is **synchronous by default**. A Scheduler controls *when/on what queue* work runs. Inject with
`observeOn` (when **values are delivered**) or `subscribeOn` (when the **subscription** runs).
- `asapScheduler` — microtask (like `Promise.then`); after sync, before `setTimeout`.
- `asyncScheduler` — macrotask (`setTimeout`); after sync **and** microtasks.
- `queueScheduler` — sync but queued; `animationFrameScheduler` — next `requestAnimationFrame`.

## Example (`example.ts`)
`of('x')` is synchronous — its value prints **between** the surrounding logs.

## Task (`task.ts`)
`observeOn(asyncScheduler)` defers emission so the "after" log prints **before** the values.

## Key insights
- Emission order follows the **scheduler's queue**, not code order: an `asap` (microtask) emission
  beats an `async` (macrotask) one *even if subscribed later*, and both run after synchronous code.

## Going deeper
- `of(1,2,3)` through `observeOn(asyncScheduler)` uses **three macrotasks** (one per value, plus one
  for `complete`) — **not** one batched. `asapScheduler` batches the same source into **one**
  microtask flush.
- How to prove turn-boundaries: a **microtask probe**. `queueMicrotask`/`Promise.then` runs between
  macrotasks but never mid-one, so a microtask logging *between* each value witnesses a macrotask
  boundary. A competing `setTimeout` can't — FIFO pins it entirely before or after the batch.
