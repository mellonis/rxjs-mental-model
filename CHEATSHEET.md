# RxJS Mental Model — Cheat Sheet

A one-page recap of Ticks 1–16. Run any lesson with `npm run tick1:task` … `tick16:task`.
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

## 5. Cold vs hot, and Subjects

- **Cold** — producer created *per subscriber*; each gets its own run. (`of`, `from`, `interval`, HTTP.)
- **Hot** — producer shared; subscribers see the same emissions live. Subscribe late → miss earlier values.

A **Subject** is both an Observer and an Observable — push with `.next()`, and it **multicasts** to all current subscribers.

| Type | Memory for late subscribers |
|---|---|
| `Subject` | none — only values emitted after you subscribe |
| `BehaviorSubject(seed)` | replays the **latest** value (starts at `seed`) |
| `ReplaySubject(n)` | replays the last `n` values |

```ts
const chat$ = new Subject<string>();
chat$.subscribe(v => console.log('A', v));
chat$.next('first');                 // A only
chat$.subscribe(v => console.log('B', v));
chat$.next('second');                // A and B; B never saw 'first'
```

## 6–7. Combination operators

Take multiple streams, produce one. Pick by *when* you want output:

| Operator | Fires when… | Emits |
|---|---|---|
| `merge(a$, b$)` | any source fires | that value (no pairing) |
| `combineLatest([a$, b$])` | any source fires *(after all have emitted once)* | array of each source's **latest** |
| `withLatestFrom(other$)` | **only the primary** fires | `[primary, latest-of-other]` |
| `zip(a$, b$)` | both have the next **index** ready | pair by index; extras dropped |
| `forkJoin([a$, b$])` | all **complete** | each one's last value (like `Promise.all`) |

Key contrasts:
- `combineLatest` reacts to **anyone**; `withLatestFrom` reacts **only to the trigger** (the other is just a snapshot). Save-button + form-state is `withLatestFrom`.
- `combineLatest`/`zip` stay silent until every source has produced a value — with plain `Subject`s that means no output until all have fired; `BehaviorSubject`s are pre-seeded so output starts immediately.
- `combineLatest`/`zip`/`withLatestFrom` emit a **positional array** — read it back by position, not name: `([a, b]) => ...`.

```ts
combineLatest([first$, last$]).subscribe(([f, l]) => console.log(f, l)); // any change
save$.pipe(withLatestFrom(value$)).subscribe(([_, v]) => save(v));       // only on save
```

## 8. Error handling — errors are terminal

A thrown exception inside an operator (or a source calling `error`) becomes the stream's
**error** notification and **terminates** the stream — no more `next`, no `complete`.
If `subscribe` has no `error` handler, RxJS rethrows it as an unhandled error. Always handle it:

```ts
source$.subscribe({
  next: v => console.log(v),
  error: e => console.error('stream failed:', e.message),
});
```

Recover *inside* the pipe:

- `catchError((err, caught) => fallback$)` — catches errors from operators **above** it and
  **replaces the dead stream** with the Observable you return (`of(default)`, or `EMPTY` to
  just complete quietly). It does NOT resume the original — that stream is over.
- `retry(n)` — on error, **resubscribe to the source** and try again up to `n` times (flaky requests).

Blast-radius rule (the key idiom): the scope of `catchError` = how much dies.

```ts
// One bad item kills everything — output stops at the error:
from(items).pipe(map(parse), catchError(() => of(-1)));

// Resilient — error contained per item, the rest keep flowing:
from(items).pipe(
  mergeMap(s => of(s).pipe(map(parse), catchError(() => EMPTY)))
);
```
Put `catchError` **inside** the per-item inner pipe for per-item recovery; **outside** when any
failure should abort the whole stream.

## 9. Marble testing (TestScheduler)

Test streams in **virtual time** — instant and deterministic — asserting with ASCII marbles.

Marble syntax: `-` = 1 frame (10ms) of nothing · letter = a value (mapped via a dict) ·
`|` = complete · `#` = error · `(ab)` = simultaneous · space = alignment only.

```ts
const scheduler = new TestScheduler((a, b) => assert.deepStrictEqual(a, b));
scheduler.run(({ cold, expectObservable }) => {
  const source$ = cold('-a-b-c|', { a: 1, b: 2, c: 3 });
  const result$ = source$.pipe(map(x => x * 10));
  expectObservable(result$).toBe('-a-b-c|', { a: 10, b: 20, c: 30 });
});
```

Intuition: `map` keeps the **same marble string** (timing preserved, values change).
Shape-changers differ — `filter` leaves gaps (`----b--|`), `debounceTime` shifts marbles right.
A failed assertion prints an expected-vs-actual diff pinpointing the frame.

## 10. shareReplay — fetch once, share everywhere

Cold Observables re-run the producer per subscriber (Tick 5). For a source with a real
side effect (HTTP, expensive compute) that means N subscribers = N executions. `shareReplay(n)`:

1. **Multicasts** — runs the source **once**, shares that single execution (makes it hot).
2. **Replays** the last `n` values to **late** subscribers, via an internal `ReplaySubject` —
   so someone subscribing after the source emitted (even after it completed) still gets the
   value, without re-running the source.

```ts
const data$ = http$.pipe(shareReplay(1)); // one request, many consumers
data$.subscribe(a);          // triggers the request
data$.subscribe(b);          // shares it
setTimeout(() => data$.subscribe(c), 1000); // c gets the buffered value, no new request
```

Gotcha: default `shareReplay(1)` keeps the source subscription + buffer alive forever (fine for
a completing HTTP call, leaks for an infinite source). Use `shareReplay({ bufferSize: 1,
refCount: true })` to tear the source down when subscribers drop to zero.

## 11. scan vs reduce — accumulation

Both take `(acc, value) => newAcc` + a seed, like `Array.reduce`. They differ in *when they emit*:

- `scan(fn, seed)` — emits the **running** accumulator on **every** value. Live state.
- `reduce(fn, seed)` — emits **only the final** value, **once the source completes**. One output.

```ts
of(1,2,3,4).pipe(scan((a,n) => a+n, 0));   // -> 1, 3, 6, 10  (every step)
of(1,2,3,4).pipe(reduce((a,n) => a+n, 0));  // -> 10           (only at complete)
```

Trap: `reduce` (and `toArray`, `last`, `count`) emit **nothing** on a source that never completes
(`interval`, a `Subject` you never complete). For a running result on an endless stream, use `scan`.

`scan` is the idiomatic state container — a Redux-style reducer in one line:

```ts
actions$.pipe(scan((state, action) => reducer(state, action), initialState));
```

## 12. debounceTime + distinctUntilChanged — the type-ahead recipe

- `debounceTime(ms)` — emit the **latest** value only after the source is **quiet for `ms`**.
  Each new value resets the timer. Collapses bursts (keystrokes). Cares about *timing*, not content.
- `distinctUntilChanged([compare])` — emit only if **different from the previously emitted value**
  (`===` by default). Drops **consecutive** duplicates only — `a, a, b, a` → `a, b, a`. Not a global dedupe.

The classic search box, combining this with `switchMap` (Tick 4):

```ts
input$.pipe(
  debounceTime(200),          // wait for the user to stop typing
  distinctUntilChanged(),     // skip a query identical to the last one
  switchMap(q => search(q)),  // request latest term, cancel stale in-flight ones
).subscribe(showResults);
```

Why "consecutive only" is right here: re-running the query you *just* ran is wasteful (drop it),
but returning to an earlier term after searching something else is a genuinely new search (keep it).
For objects, pass a comparator: `distinctUntilChanged((a, b) => a.id === b.id)`.

## 13. takeUntil — subscription cleanup

Infinite streams (`interval`, a `Subject`, a socket) never complete on their own — subscribe and
forget to unsubscribe and they leak. `takeUntil(notifier$)` mirrors the source until `notifier$`
emits its **first** value (the value itself is irrelevant), then **completes** the source.

The idiomatic teardown: one `destroy$` Subject every long-lived stream pipes through. A single
`destroy$.next()` is multicast (Tick 5) to every `takeUntil`, completing them all at once.

```ts
const destroy$ = new Subject<void>();
a$.pipe(takeUntil(destroy$)).subscribe(...);
b$.pipe(takeUntil(destroy$)).subscribe(...);
// teardown (e.g. Angular ngOnDestroy):
destroy$.next();      // completes a$ AND b$
destroy$.complete();  // tear down the signal itself
```

Keep `takeUntil` **last** in the pipe so it can cut off everything above it. Without it, an
infinite source emits forever and the subscription outlives whatever created it.

## 14. Custom operators

An operator is just a function `(source$: Observable<T>) => Observable<R>` — the type
`OperatorFunction<T, R>`. `.pipe(op1, op2)` is literally `op2(op1(source$))`. So you can write your own.

By composition (preferred — built-ins handle teardown/errors/completion for you):

```ts
const multiplyBy = (f: number): OperatorFunction<number, number> =>
  (src$) => src$.pipe(map(x => x * f));
```

From scratch (full control, more responsibility):

```ts
const runningAverage = (): OperatorFunction<number, number> =>
  (src$) => new Observable<number>((sub) => {
    let sum = 0, count = 0;                     // state per subscription (callback runs per subscribe)
    return src$.subscribe({                     // RETURN the subscription = teardown propagates
      next: n => { sum += n; count += 1; sub.next(sum / count); },
      error: e => sub.error(e),                 // you must forward these yourself
      complete: () => sub.complete(),
    });
  });
```

Three rules for the from-scratch form: state declared inside the callback is per-subscription;
**return the source subscription** or downstream unsubscribe won't stop the source (leak); and you
must forward `error`/`complete` manually. Composition avoids all three pitfalls — prefer it.

## 15. Schedulers — when work runs

RxJS is **synchronous by default** — `of(1,2,3).subscribe(...)` emits before the next line runs.
A Scheduler controls *when/on what queue* work happens. Inject with `observeOn(scheduler)` (when
**values are delivered**) or `subscribeOn(scheduler)` (when the **subscription/source setup** runs).

| Scheduler | Queue | Runs… |
|---|---|---|
| (none) | — | synchronously, inline |
| `queueScheduler` | sync, queued | now, but queued (avoids re-entrancy) |
| `asapScheduler` | microtask | after sync, before `setTimeout` (like `Promise.then`) |
| `asyncScheduler` | macrotask | via `setTimeout` — after sync **and** microtasks |
| `animationFrameScheduler` | rAF | next animation frame (smooth visual updates) |

```ts
console.log('A');
of(1).pipe(observeOn(asyncScheduler)).subscribe(v => console.log('B', v));
console.log('C');
// -> A, C, B   (emission deferred to a macrotask)
```

Key model: **emission order follows the scheduler's queue, not the order you wrote the code.**
An `asap` (microtask) emission beats an `async` (macrotask) one even if subscribed later — the loop
drains all microtasks before any macrotask. You rarely set these explicitly; operators pick sane
defaults. Reach for them to defer heavy work off the current frame, drive animations, or control
timing in tests.

## 16. Capstone — backoffWithJitter() retry operator

A real, reusable operator combining custom-operator composition (Tick 14), `retry` (Tick 8),
and `timer` (Tick 3). `retry({ count, delay })`'s `delay` returns an Observable; emitting from it
triggers a resubscribe, so `timer(wait)` = "wait, then try again".

```ts
const backoffWithJitter = <T>(o: BackoffOptions = {}): OperatorFunction<T, T> => {
  const { maxRetries = 5, baseMs = 100, capMs = 2000, jitterRatio = 0.1, shouldRetry = () => true } = o;
  return (src$) => src$.pipe(retry({
    count: maxRetries,
    delay: (err, n) => {
      if (!shouldRetry(err)) return throwError(() => err);        // opt out -> give up now (err, NOT err.message)
      const backoff = Math.min(capMs, baseMs * 2 ** (n - 1));     // exponential, capped
      const wait = Math.max(0, backoff + backoff * jitterRatio * (Math.random() * 2 - 1)); // ±ratio jitter
      return timer(wait);
    },
  }));
};
```

Gotchas learned here: `throwError(() => err)` forwards the *Error* (using `err.message` sends a
string, so downstream `e.message` is `undefined`); `count: N` means N retries = N+1 total attempts;
destructure options with defaults so types are non-optional. Jitter strategy is a real decision —
full jitter (`random × backoff`) de-correlates clients best; centered (`backoff ± ratio`) keeps the
schedule predictable but protects less against thundering herds.

## Quick reference

- Convention: Observable variables end in `$` (e.g. `numbers$`).
- In strict TS, type the source: `new Observable<number>(...)` — otherwise values are `unknown`.
- Cold by default; reach for a Subject (or `share()`) only when you actually need multicasting.
