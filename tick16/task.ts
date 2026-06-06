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

// write your code here
