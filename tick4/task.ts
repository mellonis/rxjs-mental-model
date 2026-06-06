// Tick 4 — Higher-order observables: switchMap / mergeMap
// Run:  npm run tick4:task     (or: npx tsx tick4/task.ts)
import { of, from, switchMap, delay, Observable } from 'rxjs';

// A helper that simulates an async request: given a term, it returns an
// Observable that emits one result after `ms` milliseconds, then completes.
function fakeSearch(term: string, ms = 300): Observable<string> {
  return of(`result: ${term}`).pipe(delay(ms));
}

// ---------------------------------------------------------------------------
// YOUR TASK:
//
// Same source of three terms. But simulate a type-ahead search where you only
// care about the LATEST term — earlier in-flight searches should be CANCELLED.
//
//   1. emit 'react', 'redux', 'rxjs' (use from)
//   2. for each term, call fakeSearch(term)
//   3. use the operator that cancels superseded inner Observables
//   4. log each result
//
// Expected output: just ONE line ->  result: rxjs
// (because 'react' and 'redux' get cancelled before their 300ms elapses)
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// switchMap cancels each in-flight inner request when the next term arrives → only the LAST ('rxjs')
// survives. mergeMap keeps all; concatMap queues in order; exhaustMap ignores new while one is busy.
// Mental model: "only the latest matters, cancel the rest" = type-ahead search / route changes.

from(['react', 'redux', 'rxjs'])
    .pipe(
        switchMap((term) => fakeSearch(term))
    )
    .subscribe((res) => console.log(res));
