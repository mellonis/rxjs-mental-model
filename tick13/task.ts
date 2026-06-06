// Tick 13 — takeUntil (subscription cleanup / teardown)
// Run:  npm run tick13:task     (or: npx tsx tick13/task.ts)
import {interval, Subject, map, takeUntil, zip, finalize} from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — one destroy$ signal that tears down TWO streams at once:
//
//   1. const destroy$ = new Subject<void>()
//   2. a$ = interval(100).pipe(map(n => `a${n}`), takeUntil(destroy$))
//   3. b$ = interval(100).pipe(map(n => `b${n}`), takeUntil(destroy$))
//   4. subscribe to BOTH; on next log the value, on complete log "<name> done"
//      (e.g. "A done" / "B done")
//   5. after 350ms: destroy$.next();  then destroy$.complete();
//
// Expected (timing-interleaved, but both stop together):
//   a0, b0   (~100ms)
//   a1, b1   (~200ms)
//   a2, b2   (~300ms)
//   A done, B done   (~350ms — ONE signal completes BOTH)
//
// Question: why does a single destroy$.next() complete both streams, and what
// would happen to a$/b$ if you forgot the takeUntil entirely?
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// One destroy$.next() completes BOTH streams (a Subject multicasts). finalize fires on complete AND
// unsubscribe, so it logs even when zip silently UNSUBSCRIBES b$ on its own completion — a
// tap({ complete }) would MISS that teardown. Keep takeUntil LAST in the pipe.
// (merge waits for every source to complete; zip ends the others as soon as one completes.)

const destroy$ = new Subject<void>();

const a$  = interval(100)
    .pipe(
        map((n) => `a${n}`),
        takeUntil(destroy$),
        // tap({complete: () => console.log('  A stopped')})
        finalize(() => console.log('  A stopped'))
    );
const b$  = interval(100)
    .pipe(
        map((n) => `b${n}`),
        takeUntil(destroy$),
        // tap({complete: () => console.log('  B stopped')})
        finalize(() => console.log('  B stopped'))
    );

zip([a$, b$])
    .pipe(
        finalize(() => console.log('  A done, B done'))
    )
    .subscribe({
        next: ([a, b]) => console.log(`  ${a}, ${b}`),
        //complete: () => console.log('  A done, B done'),
    });

setTimeout(() => {
    destroy$.next();
    destroy$.complete();
}, 350);
