// Tick 11 — scan vs reduce (stateful accumulation)
// Run:  npm run tick11:example     (or: npx tsx tick11/example.ts)
import { of, scan } from 'rxjs';

// ---- Example: scan emits the RUNNING accumulator on every value -----------
// Same accumulator as Array.reduce, but you see every intermediate state.
console.log('--- example: scan (running sum) ---');
of(1, 2, 3, 4)
  .pipe(scan((acc, n) => acc + n, 0))
  .subscribe((v) => console.log('  scan:', v));
// -> 1, 3, 6, 10   (one line per source value)
