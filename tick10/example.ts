// Tick 10 — shareReplay (multicast + replay to late subscribers)
// Run:  npm run tick10:example     (or: npx tsx tick10/example.ts)
import { defer, of } from 'rxjs';

// ---- Example: NO share -> cold source re-runs for EACH subscriber ---------
// defer() rebuilds the inner observable on every subscription, so the side
// effect (the console.log + counter) fires once per subscriber.
let runs = 0;
const expensive$ = defer(() => {
  runs++;
  console.log(`  >>> source executed (run #${runs})`);
  return of(42);
});

console.log('--- example: no share (executes per subscriber) ---');
expensive$.subscribe((v) => console.log('  A:', v));
expensive$.subscribe((v) => console.log('  B:', v));
// -> source executed twice (run #1, run #2). Two subscribers = two executions.
