// Tick 1 — Observable, Observer, Subscription
// Run:  npm run tick1:task     (or: npx tsx tick1/task.ts)
import { Observable } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK:
//
// 1. Create an Observable called numbers$ that emits 1, 2, 3 and then completes.
// 2. Subscribe to it. On each value, log the SQUARE of the value (1, 4, 9).
// 3. When it completes, log "finished".
//
// Do NOT use any operators yet (no .pipe, no map) — just next/complete.
// ---------------------------------------------------------------------------

const numbers$ = new Observable<number>((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);
  subscriber.complete();
});

console.log('--- your task ---');

// write your code here
