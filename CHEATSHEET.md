# RxJS Mental Model — Cheat Sheet

A one-page recap of Ticks 1–4. Run any lesson with `npm run tick1:task` … `tick4:task`.
Type-check everything with `npm run typecheck`.

## 1. The core nouns

- **Observable** — a *lazy* stream of values. Nothing runs until you `.subscribe()`.
  Defining it does nothing; subscribing twice runs the producer twice.
- **Observer** — the object you subscribe with: `{ next, error, complete }`.
  `next(v)` fires per value; `error(e)` or `complete()` fires once and ends the stream.
- **Subscription** — what `.subscribe()` returns; call `.unsubscribe()` to stop early.

```ts
const numbers$ = new Observable<number>((sub) => {
  sub.next(1); sub.next(2); sub.complete();
  sub.next(99); // ignored — already completed
});
numbers$.subscribe({ next: v => console.log(v), complete: () => console.log('done') });
```

Observable vs Promise: a Promise resolves to **one** value; an Observable emits **many**, then completes.

## 2. Creating & transforming — `pipe`, `map`, `filter`

You rarely write `new Observable` by hand. Use creation operators:

- `of(a, b, c)` — emit each argument, then complete.
- `from([...])` — emit each item of an array / promise / iterable.

`.pipe(...)` chains operators; each takes a stream and returns a **new** stream.

- `map(fn)` — transform each value.
- `filter(pred)` — keep values where `pred` is true.

```ts
from(words).pipe(
  filter(v => v.length > 3),   // order matters: filter first = transform less
  map(v => v.toUpperCase()),
).subscribe(v => console.log(v));
```

## 3. Time — `interval`, `take`, `tap`

- `interval(ms)` — emits `0,1,2,…` every `ms`. **Never completes on its own.**
- `take(n)` — pass first `n` values, then **complete** (this is what stops `interval`).
- `tap(fn)` — side effect (logging) that passes the value through unchanged. Not for transforming.

Operator **order changes what gets counted**: `take(6)` before `filter` counts 6 *source* emissions; after `filter` it counts 6 *survivors*.

Independent subscriptions run **concurrently** — their output interleaves.

## 4. Higher-order observables — flattening

When each value triggers *another* Observable (a request, a timer), `map` alone gives you
`Observable<Observable<X>>`. Flattening operators subscribe to the inner one for you:

| Operator | Policy |
|---|---|
| `mergeMap` | run all inner streams concurrently, keep everything |
| `switchMap` | keep only the **latest**; cancel the previous (type-ahead search) |
| `concatMap` | queue inner streams, run in order |
| `exhaustMap` | ignore new ones while one is still running |

```ts
from(terms).pipe(
  switchMap(term => fakeSearch(term)) // only the last term's result survives
).subscribe(console.log);
```

