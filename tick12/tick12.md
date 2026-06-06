# Tick 12 — `debounceTime` + `distinctUntilChanged`

> Run: `npm run tick12:example` · `npm run tick12:task`

## Concept
- `debounceTime(ms)` — emit the **latest** value only after the source is **quiet for `ms`**. Each
  new value resets the timer; collapses keystroke bursts. Cares about *timing*, not content.
- `distinctUntilChanged()` — emit only if **different from the previously emitted value**. Drops
  **consecutive** duplicates only (`a, a, b, a` → `a, b, a`); not a global dedupe.

## Example (`example.ts`)
`debounceTime` alone — bursts collapse, but a retyped identical query still slips through.

## Task (`task.ts`)
Add `distinctUntilChanged` → the duplicate is dropped → `query: rxjs`, `query: angular`.

## Key insights
- Full type-ahead recipe: `debounceTime` → `distinctUntilChanged` → `switchMap(request)` → render.
- "Consecutive only" is correct: re-running the query you *just* ran is wasteful (drop it), but
  returning to an earlier term after a detour is a genuinely new search (keep it).
- For objects, pass a comparator: `distinctUntilChanged((a, b) => a.id === b.id)`.
