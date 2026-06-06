// Tick 2 — Creation operators + pipe / map / filter
// Run:  npm run tick2:example     (or: npx tsx tick2/example.ts)
import { of, map, filter } from 'rxjs';

// ---- Example (study this) -------------------------------------------------
// You rarely build Observables by hand. Creation operators do it for you:
//   of(a, b, c) -> emits each argument, then completes
//   from([..])  -> emits each item of an array (or promise/iterable), then completes
//
// .pipe(...) chains OPERATORS. Each operator takes the stream and returns a new
// stream. map transforms each value; filter drops values that fail a test.

console.log('--- example ---');
of(1, 2, 3, 4)
  .pipe(
    filter((n) => n % 2 === 0), // keep evens -> 2, 4
    map((n) => n * 10)          // transform   -> 20, 40
  )
  .subscribe((v) => console.log('got:', v));
