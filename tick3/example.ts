// Tick 3 — Async streams: interval, take, tap
// Run:  npm run tick3:example     (or: npx tsx tick3/example.ts)
import { interval, take, tap } from 'rxjs';

// ---- Example (study this) -------------------------------------------------
// interval(ms) emits 0, 1, 2, 3, ... one every `ms` milliseconds. It NEVER
// completes on its own — it would run forever. take(n) lets only the first n
// values through, then completes the stream (which also stops interval).
//
// tap(fn) runs a side effect (like logging) WITHOUT changing the value — great
// for debugging what flows between operators. It is NOT for transforming.

console.log('--- example --- (watch values arrive over ~3s)');
interval(1000)
  .pipe(
    tap((n) => console.log('  tick raw:', n)), // peek at the source
    take(3)                                     // 0, 1, 2 then complete
  )
  .subscribe({
    next: (v) => console.log('got:', v),
    complete: () => console.log('done'),
  });
