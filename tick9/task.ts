// Tick 9 — Marble testing with TestScheduler
// Run:  npm run tick9:task     (or: npx tsx tick9/task.ts)
import { TestScheduler } from 'rxjs/testing';
import { map } from 'rxjs';
import assert from 'node:assert';

// A fresh scheduler per test. The callback is how it checks equality.
const makeScheduler = () =>
  new TestScheduler((actual, expected) => assert.deepStrictEqual(actual, expected));

// ---------------------------------------------------------------------------
// YOUR TASK — write a marble test for map(n => n * n):
//
//   source$ = cold('--a-b-c|', { a: 1, b: 2, c: 3 })
//   result$ = source$.pipe(map((n) => n * n))
//
//   Fill in the expectObservable(...).toBe(...) line. Think about:
//     - does the marble STRING change? (does map change timing?)
//     - what does the values dictionary become?
//
//   If your assertion is correct, this prints "PASS". If wrong, it throws a
//   deepStrictEqual error showing expected vs actual — read that diff.
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// map preserves timing → identical marble string, only the values change. Shape-changers differ
// (filter leaves gaps like ----b--|, debounceTime shifts marbles right). A wrong .toBe(...) prints
// an expected-vs-actual diff pinpointing the frame.
makeScheduler().run(({ cold, expectObservable }) => {
  const source$ = cold('--a-b-c|', { a: 1, b: 2, c: 3 });
  const result$ = source$.pipe(map((n) => n * n));

  expectObservable(result$).toBe( '--a-b-c|', { a: 1, b: 4, c: 9 });
});
console.log('  PASS: ...');
