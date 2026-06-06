# Tick 13 — `takeUntil` (subscription cleanup)

> Run: `npm run tick13:example` · `npm run tick13:task`

## Concept
Infinite streams (`interval`, Subjects, sockets) never complete — subscribe and forget and they
leak. `takeUntil(notifier$)` mirrors the source until `notifier$` emits its **first** value, then
**completes** it. Idiomatic teardown: one `destroy$` Subject every long-lived stream pipes through;
a single `destroy$.next()` completes them all.

## Example (`example.ts`)
`takeUntil(stop$)` stops an `interval`.

## Task (`task.ts`)
One `destroy$` tears down two intervals at once.

## Key insights
- One `destroy$.next()` completes **both** streams because a Subject multicasts (Tick 5).
- **`tap({ complete })` vs `finalize`:** `tap({ complete })` fires only on a real *completion*. If an
  operator (e.g. `zip`) silently **unsubscribes** a source, no `complete` fires and `tap` misses it.
  `finalize(fn)` fires on complete, error, **and** unsubscribe — use it for cleanup that must always run.
- Keep `takeUntil` **last** in the pipe so it can cut off everything above it.

## Going deeper
We hit this live: `zip([a$, b$])` completes when one source completes and then **unsubscribes** the
other. With `tap({ complete })` the second "stopped" log never fired; switching to `finalize` made
both fire — a direct demonstration that unsubscription is not completion.
