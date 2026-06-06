// Tick 9 — Marble testing with TestScheduler
// Run:  npm run tick9:example     (or: npx tsx tick9/example.ts)
import { TestScheduler } from 'rxjs/testing';
import { map } from 'rxjs';
import assert from 'node:assert';

// A fresh scheduler per test. The callback is how it checks equality.
const makeScheduler = () =>
  new TestScheduler((actual, expected) => assert.deepStrictEqual(actual, expected));

// ---- Example: testing map (timing preserved, values transformed) ----------
console.log('--- example: map test ---');
makeScheduler().run(({ cold, expectObservable }) => {
  const source$ = cold('-a-b-c|', { a: 1, b: 2, c: 3 });
  const result$ = source$.pipe(map((x) => x * 10));
  //                                  same shape, only values change v
  expectObservable(result$).toBe('-a-b-c|', { a: 10, b: 20, c: 30 });
});
console.log('  PASS: map preserves timing, multiplies values');
