// Tick 14 — Custom operators
// Run:  npm run tick14:task     (or: npx tsx tick14/task.ts)
import {map, Observable, of, type OperatorFunction, scan} from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — write a custom operator `runningAverage()`:
//
//   It takes a stream of numbers and emits the running MEAN after each value.
//   Signature:  const runningAverage = (): OperatorFunction<number, number> => ...
//
//   Hint: scan to accumulate { sum, count }, then map to sum / count.
//
//   Use it:  of(10, 20, 30).pipe(runningAverage()).subscribe(v => console.log('  avg:', v))
//
// Expected output:
//   avg: 10     (10 / 1)
//   avg: 15     ((10+20) / 2)
//   avg: 20     ((10+20+30) / 3)
//
// BONUS (optional): write the SAME operator from scratch with `new Observable`
// that subscribes to the source, tracks sum/count, and calls subscriber.next /
// .error / .complete itself. Notice how much scan + map saved you.
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
