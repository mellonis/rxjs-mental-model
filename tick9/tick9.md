# Tick 9 — Marble testing (TestScheduler)

> Run: `npm run tick9:example` · `npm run tick9:task`

## Concept
Test streams in **virtual time** — instant and deterministic — asserting with ASCII marble diagrams.
Syntax: `-` = one frame (10ms) of nothing · a letter = a value (mapped via a dict) · `|` = complete ·
`#` = error · `(ab)` = simultaneous · space = alignment. Build inputs with `cold(...)`, assert with
`expectObservable(result$).toBe(marble, values)`, all inside `scheduler.run(...)`.

## Example (`example.ts`)
A passing `map(x => x * 10)` test.

## Task (`task.ts`)
Write a marble test for `map(n => n * n)` over `cold('--a-b-c|', {a:1,b:2,c:3})` → same marble
string, values `{a:1,b:4,c:9}`.

## Key insights
- `map` **preserves timing**: identical marble string in and out, only the values change.
- Shape-changers differ: `filter` leaves gaps (`----b--|`), `debounceTime` shifts marbles right.
- A failed `toBe` prints an expected-vs-actual diff pinpointing the exact frame.
