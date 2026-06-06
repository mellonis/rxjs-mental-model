// Tick 4 — Higher-order observables: switchMap / mergeMap
// Run:  npm run tick4:example     (or: npx tsx tick4/example.ts)
import { of, from, mergeMap, delay, Observable } from 'rxjs';

// A helper that simulates an async request: given a term, it returns an
// Observable that emits one result after `ms` milliseconds, then completes.
function fakeSearch(term: string, ms = 300): Observable<string> {
  return of(`result: ${term}`).pipe(delay(ms));
}

// ---- Example (study this) -------------------------------------------------
// The source emits three terms (synchronously, basically at once). Each term
// must trigger a fakeSearch -> an inner Observable. mergeMap subscribes to ALL
// of them concurrently, so you get every result (order = whoever resolves).
console.log('--- example: mergeMap (keeps all) ---');
from(['apple', 'banana', 'cherry'])
  .pipe(
    mergeMap((term) => fakeSearch(term))
  )
  .subscribe((res) => console.log(res));
// -> result: apple, result: banana, result: cherry  (all three, ~300ms later)
