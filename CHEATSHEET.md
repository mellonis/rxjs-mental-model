# RxJS Mental Model — Cheat Sheet

A one-page recap of Tick 1. Run it with `npm run tick1:task`.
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

