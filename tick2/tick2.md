# Tick 2 — Creation operators + `pipe` / `map` / `filter`

> Run: `npm run tick2:example` · `npm run tick2:task`

## Concept
You rarely write `new Observable` by hand. **Creation operators** build them: `of(a, b, c)` emits
each argument then completes; `from([...])` emits each element of an array (also promises/iterables).
`.pipe(...)` chains **operators** — each takes a stream in and returns a *new* stream out. `map(fn)`
transforms each value; `filter(pred)` passes only values where `pred` is true.

## Example (`example.ts`)
`of(1,2,3,4)` → `filter(even)` → `map(×10)` → `20, 40`.

## Task (`task.ts`)
From `['cat','elephant','dog','butterfly','ox','giraffe']`: `from` → keep words longer than 3 →
uppercase → `ELEPHANT, BUTTERFLY, GIRAFFE`.

## Key insights
- **Order matters:** `filter` before `map` means you only transform the values that survive.
- `.subscribe(fn)` is shorthand for `.subscribe({ next: fn })`.

## TypeScript notes (worth knowing)
- **Why `.ts`, not `.js`:** strict typing catches mistakes like `v.toFixed()` on a `string`
  (`toFixed` is a *Number* method) at **compile time**. In plain `.js` the editor still shows types
  but reports *no error*, so the bug only surfaces at runtime (`v.toFixed is not a function`). Turn
  the check on with a `tsconfig` (this repo) or `// @ts-check`.
- **A hover quirk:** in `map((v) => …)` your editor may display `v`'s type as a bare generic name
  like `A` instead of `string`. That's just how it renders `pipe`'s inferred type parameter for the
  operator's *input*; the real type is `string` (the value your `.subscribe` receives infers
  correctly). It's a display artifact, confirmed by `tsc`.
