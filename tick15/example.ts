// Tick 15 — Schedulers (when work runs)
// Run:  npm run tick15:example     (or: npx tsx tick15/example.ts)
import {of} from 'rxjs';

// ---- Example: default is SYNCHRONOUS --------------------------------------
// of(...) emits everything immediately, before the next line runs. So the
// emission log (2) appears BETWEEN the surrounding logs (1) and (3).
console.log('--- example: synchronous (no scheduler) ---');
console.log('  1: before subscribe');
of('x').subscribe((v) => console.log('  2: got', v));
console.log('  3: after subscribe');
// -> 1, 2, 3   (emission is synchronous)
