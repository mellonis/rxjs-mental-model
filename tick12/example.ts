// Tick 12 — debounceTime + distinctUntilChanged (the type-ahead recipe)
// Run:  npm run tick12:example     (or: npx tsx tick12/example.ts)
import {Subject, debounceTime} from 'rxjs';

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

// ---- Example: debounceTime ONLY -------------------------------------------
// Each burst collapses to its last value (200ms of quiet after each burst).
// BUT the duplicate 'rxjs' from burst 2 still gets through — debounce only
// looks at timing, not content.
console.log('--- example: debounceTime only ---');
const input$ = new Subject<string>();
input$
  .pipe(debounceTime(200))
  .subscribe((term) => console.log('  search for:', term));
typeInto(input$, schedule);
// -> search for: rxjs, search for: rxjs, search for: angular   (rxjs twice!)
