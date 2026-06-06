// Tick 9 — Marble testing with TestScheduler
// Run:  npm run tick9:task     (or: npx tsx tick9/task.ts)
import { TestScheduler } from 'rxjs/testing';
import { map, filter } from 'rxjs';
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

// write your code here
