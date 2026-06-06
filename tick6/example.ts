// Tick 6 — Combination operators: merge, combineLatest, withLatestFrom, zip
// Run:  npm run tick6:example     (or: npx tsx tick6/example.ts)
import { Subject, merge } from 'rxjs';

// ---- Example: merge (interleave whatever fires) ---------------------------
// merge subscribes to all sources and forwards each value as it arrives.
// No pairing, no waiting — just a combined firehose, in call order here.
console.log('--- example: merge ---');
const a$ = new Subject<string>();
const b$ = new Subject<string>();
merge(a$, b$).subscribe((v) => console.log('  merged:', v));
a$.next('a1');
b$.next('b1');
a$.next('a2');
// -> merged: a1, merged: b1, merged: a2
