// Tick 15 — Schedulers (when work runs)
// Run:  npm run tick15:task     (or: npx tsx tick15/task.ts)
import {asapScheduler, asyncScheduler, observeOn, of} from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — defer the emissions with a scheduler:
//
//   Take of(1, 2, 3) and make it emit ASYNCHRONOUSLY, so that the "after"
//   log prints BEFORE any emitted value.
//
//   1. console.log('  A: before')
//   2. of(1, 2, 3).pipe( observeOn(asyncScheduler) ).subscribe(v => console.log('  B: got', v))
//   3. console.log('  C: after')
//
// Expected output:
//   A: before
//   C: after          <-- synchronous code finishes first
//   B: got 1
//   B: got 2
//   B: got 3          <-- emissions delivered later, on the async scheduler
//
// Question: why does C now print before B? And what changes if you swap
// asyncScheduler for asapScheduler?
//
// BONUS: subscribe TWO versions in a row — one with asapScheduler, one with
// asyncScheduler — plus a plain Promise.resolve().then(...). Predict the order,
// then run it. (microtask = asap & Promise; macrotask = async/setTimeout)
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
