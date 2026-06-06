// Tick 8 — Error handling: catchError, retry
// Run:  npm run tick8:example     (or: npx tsx tick8/example.ts)
import { of, map, catchError } from 'rxjs';

// ---- Example: catchError replaces the dead stream with a fallback ---------
// When n === 2 we throw. The stream ERRORS (terminates), then catchError swaps
// in of(-1), which emits -1 and completes. Note: 3 is NEVER reached.
console.log('--- example: catchError ---');
of(1, 2, 3)
  .pipe(
    map((n) => {
      if (n === 2) throw new Error('boom at 2');
      return n;
    }),
    catchError((err) => {
      console.log('  caught:', err.message);
      return of(-1); // replacement stream
    })
  )
  .subscribe({
    next: (v) => console.log('  next:', v),
    complete: () => console.log('  complete'),
  });
// -> next: 1, caught: boom at 2, next: -1, complete   (no "next: 3")
