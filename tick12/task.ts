// Tick 12 — debounceTime + distinctUntilChanged (the type-ahead recipe)
// Run:  npm run tick12:task     (or: npx tsx tick12/task.ts)
import {Subject, debounceTime, distinctUntilChanged, switchMap, of, map, delay} from 'rxjs';

// Helper: push values into a subject at given millisecond offsets,
// simulating a user typing. entries = [[ms, value], ...]
function typeInto(subject: Subject<string>, entries: [number, string][]) {
  for (const [ms, value] of entries) {
    setTimeout(() => subject.next(value), ms);
  }
}

// Simulated keyboard schedule: three "bursts" of typing, 600ms apart.
//   burst 1 (0-100ms):    r -> rx -> rxjs
//   burst 2 (600-700ms):  r -> rx -> rxjs   (user retypes the SAME term)
//   burst 3 (1200-1300):  a -> an -> angular
const schedule: [number, string][] = [
  [0, 'r'], [50, 'rx'], [100, 'rxjs'],
  [600, 'r'], [650, 'rx'], [700, 'rxjs'],
  [1200, 'a'], [1250, 'an'], [1300, 'angular'],
];

// ---------------------------------------------------------------------------
// YOUR TASK — drop the redundant duplicate query:
//
//   input2$ and the same typing schedule are provided below.
//   Build a pipeline:  debounceTime(200), then distinctUntilChanged()
//   Log:  query: <term>
//
// Expected output (the duplicate 'rxjs' from burst 2 is now skipped):
//   query: rxjs
//   query: angular
//
// Question: why does distinctUntilChanged drop the 2nd 'rxjs' but NOT remove a
// later repeat that has a different term in between?
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// debounceTime waits for a quiet gap; distinctUntilChanged drops the CONSECUTIVE duplicate; switchMap
// fires the latest request — the full type-ahead recipe.
// Thin point: timeout(ms) is NOT a delay — it ERRORS if the source is too slow. To fake latency in a
// demo use delay(ms); use timeout to guard a request that might hang (pair it with catchError).
const input2$ = new Subject<string>();

input2$
    .pipe(
        debounceTime(200),
        distinctUntilChanged(),
        // emulates network request
        switchMap((query) => of(query).pipe(delay(100)).pipe(map((v) => `  response for query ${v}`)))
    )
    .subscribe({
        next: (v) => console.log('  query:', v),
    })
typeInto(input2$, schedule);
