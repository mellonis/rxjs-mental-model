// Tick 10 — shareReplay (multicast + replay to late subscribers)
// Run:  npm run tick10:task     (or: npx tsx tick10/task.ts)
import { defer, of, shareReplay } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — make the source execute ONCE and be shared:
//
// A fresh side-effecting source is provided:
let runs2 = 0;
const work$ = defer(() => {
  runs2++;
  console.log(`  >>> work executed (run #${runs2})`);
  return of(100);
});
//
//   1. Create shared$ = work$.pipe( shareReplay(1) )
//   2. Subscribe listener A     -> log  A: <v>
//   3. Subscribe listener B     -> log  B: <v>
//   4. Subscribe a LATE listener C -> log  C: <v>
//
// Expected output:
//   >>> work executed (run #1)     <-- printed ONLY ONCE
//   A: 100
//   B: 100
//   C: 100                         <-- C still gets it, replayed from the buffer
//
// Question: how many times does ">>> work executed" print, and why?
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
