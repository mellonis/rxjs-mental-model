// Tick 11 — scan vs reduce (stateful accumulation)
// Run:  npm run tick11:task     (or: npx tsx tick11/task.ts)
import { of, reduce } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — same numbers, but get only the FINAL total with reduce:
//
//   1. of(1, 2, 3, 4)
//   2. reduce((acc, n) => acc + n, 0)
//   3. subscribe, log each value
//
// Expected output:
//   10           <-- a SINGLE line, emitted when the source completes
//
// Question: why only one line? And what would reduce emit if the source were
// interval(1000) (which never completes)?
//
// BONUS (optional) — scan as a state reducer (Redux in one line):
//   const actions$ = of('inc', 'inc', 'dec', 'inc');
//   actions$.pipe(
//     scan((count, action) => action === 'inc' ? count + 1 : count - 1, 0)
//   ).subscribe(v => console.log('  count:', v));   // -> 1, 2, 1, 2
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// reduce emits ONE value, at completion (marble ~ ----(10|)). On a source that never completes it
// emits NOTHING — use scan for a running total. scan is a Redux-style reducer in one line.

of(1, 2, 3, 4) // --1-2-3-4|
    .pipe(
        reduce((acc, n) => acc + n, 0)
    ) // --10|
    .subscribe((v) => console.log('  reduce:', v));
