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
// === Review ===
// shareReplay(1) runs work$ ONCE, multicasts to A and B, and replays the buffered value to the late
// subscriber C (even after the source completed) without re-running it.
// Leak gotcha: default shareReplay(1) keeps the source + buffer alive forever — fine for a completing
// HTTP call, leaks for an infinite source. Use shareReplay({ bufferSize: 1, refCount: true }) there.

const shared$ = work$.pipe(shareReplay(1));

shared$.subscribe((v) => console.log('  A:', v));
shared$.subscribe((v) => console.log('  B:', v));
setTimeout(() => {
  shared$.subscribe((v) => console.log('  C:', v));
}, 1000);
