// Tick 8 — Error handling: catchError, retry
// Run:  npm run tick8:task     (or: npx tsx tick8/task.ts)
import { of, from, map, catchError, mergeMap, EMPTY } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — parse a list of strings, recover from a bad one:
//
//   1. from(['10', '20', 'oops', '40'])
//   2. map each string to a number; if it's NaN, throw new Error(`bad: ${s}`)
//      (hint: const n = Number(s); if (Number.isNaN(n)) throw ...)
//   3. catchError -> return of(-1)
//   4. subscribe: log each value, and log "done" on complete
//
// Expected output:
//   10
//   20
//   -1
//   done
//
// Question to answer: why does '40' never print?
//
// BONUS (uncomment-style, optional): make it RESILIENT so output is 10, 20, 40
// (skip only the bad one). Pattern: from([...]).pipe(
//   mergeMap(s => of(s).pipe(map(parse), catchError(() => EMPTY)))
// )  -- catchError INSIDE the inner pipe handles one item without killing all.
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
