// Tick 8 — Error handling: catchError, retry
// Run:  npm run tick8:task     (or: npx tsx tick8/task.ts)
import { of, from, map, catchError, mergeMap, EMPTY } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — parse a list of strings, recover from a bad one:
//
//   1. from(['10', '20', 'oops', '40'])
//   2. map each string to a number; if it's NaN, throw new Error(`bad: ${s}`)
//      (hint: const n = Number(s); if (Number.isNaN(n)) throw ...)
//   3. catchError -> return of(-1)
//   4. subscribe: log each value, and log "done" on complete
//
// Expected output:
//   10
//   20
//   -1
//   done
//
// Question to answer: why does '40' never print?
//
// BONUS (uncomment-style, optional): make it RESILIENT so output is 10, 20, 40
// (skip only the bad one). Pattern: from([...]).pipe(
//   mergeMap(s => of(s).pipe(map(parse), catchError(() => EMPTY)))
// )  -- catchError INSIDE the inner pipe handles one item without killing all.
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// catchError REPLACES the dead stream (the source already ended, so '40' is never reached).
// Blast radius: catchError INSIDE the mergeMap inner = per-item recovery (10, 20, 40); OUTSIDE = abort all.
// Thin point: when you opt out of retrying, use throwError(() => err) — pass the Error, NOT err.message
// (a string would make a downstream e.message undefined).

const parse = (nStr: string) => {
    const n = Number(nStr);

    if (Number.isNaN(n)) {
        throw new Error('invalid number');
    }

    return n;
};

from(['10', '20', 'oops', '40'])
    .pipe(
        map(parse),
        catchError(() => of(-1))
    )
    .subscribe({
        next: console.log,
        complete: () => console.log('done'),
    });

from(['10', '20', 'oops', '40'])
    .pipe(
        mergeMap((s) => of(s).pipe(map(parse), catchError(() => EMPTY)))
    )
    .subscribe({
        next: console.log,
        complete: () => console.log('done'),
    });
