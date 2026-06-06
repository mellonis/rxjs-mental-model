// Tick 16 — Capstone: backoffWithJitter() auto-retry operator
// Run:  npm run tick16:task     (or: npx tsx tick16/task.ts)
import {defer, type Observable, of, type OperatorFunction, retry, throwError, timer,} from 'rxjs';

// Helper: a fake request that fails `failTimes` times, then succeeds.
// Returns a FACTORY so each defer(...) re-runs it (retry resubscribes the source).
function makeRequest(failTimes: number): () => Observable<string> {
    let attempt = 0;
    return () =>
        defer(() => {
            attempt++;
            return attempt <= failTimes
                ? throwError(() => new Error(`HTTP 503 (attempt ${attempt})`))
                : of(`OK on attempt ${attempt}`);
        });
}

// ---------------------------------------------------------------------------
// YOUR TASK — implement a reusable, parameterized operator:
//
//   interface BackoffOptions {
//     maxRetries?: number;          // default 5
//     baseMs?: number;              // default 100
//     capMs?: number;               // default 2000  (ceiling per attempt)
//     jitterRatio?: number;         // default 0.1
//     shouldRetry?: (e: any) => boolean;  // default () => true
//   }
//
//   const backoffWithJitter = <T>(opts?: BackoffOptions): MonoTypeOperatorFunction<T> => ...
//
// Requirements:
//   1. Build on retry({ count: maxRetries, delay }).
//   2. In delay(err, n): if !shouldRetry(err), give up NOW -> return throwError(() => err).
//   3. Otherwise wait timer(jitter), where:
//        backoff = min(capMs, baseMs * 2 ** (n - 1))   // exponential, capped
//        jitter  = Math.random() * backoff             // "full jitter" in [0, backoff)
//   4. MonoType: it only retries, never transforms the value (input T -> output T).
//
// Then use it (uncomment-style):
//   defer(makeRequest(3))
//     .pipe(backoffWithJitter<string>({ baseMs: 40 }))
//     .subscribe({
//       next: v => console.log('  task:', v),
//       error: e => console.log('  task gave up:', e.message),
//     });
//
// Expected: a few "retry" logs with growing (jittered) delays, then
//   task: OK on attempt 4
//
// BONUS: make a request that always fails (makeRequest(99)) with maxRetries: 2
// and confirm it gives up after 2 retries with "task gave up".
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// throwError(() => err) forwards the Error itself (err.message would send a string → downstream
// e.message would be undefined). count:N = N retries = N+1 total attempts.
// Jitter is a real decision: centered (backoff ± ratio, used here) is schedule-predictable; FULL jitter
// (random × backoff) de-correlates clients best against thundering herds; equal jitter guarantees a
// minimum wait. retry = resubscribe-on-error; for poll-until-condition use timer + switchMap + takeWhile.

interface BackoffOptions {
    maxRetries?: number;          // default 5
    baseMs?: number;              // default 100
    capMs?: number;               // default 2000  (ceiling per attempt)
    jitterRatio?: number;         // default 0.1
    shouldRetry?: (e: any) => boolean;  // default () => true
}

const backoffWithJitter = function <T>(options: BackoffOptions = {}): OperatorFunction<T, T> {
    const {maxRetries = 5, baseMs = 100, capMs = 2000, jitterRatio = 0.1, shouldRetry = () => true} = options;

    return (source$) => source$
        .pipe(
            retry({
                count: maxRetries,
                delay: (err, n) => {
                    if (!shouldRetry(err)) return throwError(() => err);
                    const backoff = Math.min(capMs, baseMs * 2 ** (n - 1));
                    const delta = backoff * jitterRatio * (Math.random() * 2 - 1);
                    const wait = Math.max(0, backoff + delta);

                    console.log(`  retry #${n} in ${Math.round(wait)}ms (${err.message})`);

                    return timer(wait);
                },
            })
        );
}

defer(makeRequest(2))
    .pipe(
        backoffWithJitter({baseMs: 1000})
    )
    .subscribe({
        next: (v) => console.log('  example:', v),
        error: (e) => console.log('  example gave up:', e.message),
    });

// BONUS — always fails, give up after 2 retries (exercises the error/give-up path):
defer(makeRequest(99))
    .pipe(backoffWithJitter({ baseMs: 20, maxRetries: 2 }))
    .subscribe({
        next: (v) => console.log('  bonus:', v),
        error: (e) => console.log('  bonus gave up:', e.message),
    });
