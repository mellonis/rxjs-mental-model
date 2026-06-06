// Tick 1 — Observable, Observer, Subscription
// Run:  npm run tick1:example     (or: npx tsx tick1/example.ts)
import { Observable } from 'rxjs';

// ---- Example (study this) -------------------------------------------------
// An Observable is a "lazy" producer of values. Nothing happens until someone
// subscribes. When you subscribe, you hand it an Observer: { next, error, complete }.
//
// NOTE the <string> below: in strict TS you tell Observable what type it emits.
// Without it, the type is `unknown` and `v` in subscribe would be unusable.
const example$ = new Observable<string>((subscriber) => {
  subscriber.next('hello');
  subscriber.next('world');
  subscriber.complete();          // no more values after this
  subscriber.next('ignored');     // ignored: stream already completed
});

console.log('--- example ---');
example$.subscribe({
  next: (v) => console.log('got:', v),
  complete: () => console.log('done'),
});
