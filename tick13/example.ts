// Tick 13 — takeUntil (subscription cleanup / teardown)
// Run:  npm run tick13:example     (or: npx tsx tick13/example.ts)
import {interval, Subject, takeUntil} from 'rxjs';

// ---- Example: stop an infinite interval with a signal ---------------------
// interval(100) would run forever. takeUntil(stop$) completes it the moment
// stop$ emits. We fire stop$ at 350ms, after ticks 0,1,2 have arrived.
console.log('--- example: takeUntil stops an interval ---');
const stop$ = new Subject<void>();
interval(100)
  .pipe(takeUntil(stop$))
  .subscribe({
    next: (n) => console.log('  tick:', n),
    complete: () => console.log('  stopped'),
  });
setTimeout(() => stop$.next(), 350); // -> tick 0, 1, 2, then stopped
