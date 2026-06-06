// Tick 13 — takeUntil (subscription cleanup / teardown)
// Run:  npm run tick13:task     (or: npx tsx tick13/task.ts)
import {interval, Subject, map, takeUntil, zip, tap, finalize} from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — one destroy$ signal that tears down TWO streams at once:
//
//   1. const destroy$ = new Subject<void>()
//   2. a$ = interval(100).pipe(map(n => `a${n}`), takeUntil(destroy$))
//   3. b$ = interval(100).pipe(map(n => `b${n}`), takeUntil(destroy$))
//   4. subscribe to BOTH; on next log the value, on complete log "<name> done"
//      (e.g. "A done" / "B done")
//   5. after 350ms: destroy$.next();  then destroy$.complete();
//
// Expected (timing-interleaved, but both stop together):
//   a0, b0   (~100ms)
//   a1, b1   (~200ms)
//   a2, b2   (~300ms)
//   A done, B done   (~350ms — ONE signal completes BOTH)
//
// Question: why does a single destroy$.next() complete both streams, and what
// would happen to a$/b$ if you forgot the takeUntil entirely?
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
