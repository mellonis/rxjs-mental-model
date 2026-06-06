// Tick 16 — Capstone: backoffWithJitter() auto-retry operator
// Run:  npm run tick16:example     (or: npx tsx tick16/example.ts)
import {defer, type Observable, of, retry, throwError, timer,} from 'rxjs';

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

// ---- Example: inline retry with a fixed backoff (study this) --------------
// retry({ count, delay }) resubscribes the source when the delay observable
// emits. Returning timer(ms) = "wait ms, then try again".
console.log('--- example: inline retry (fixed backoff) ---');
defer(makeRequest(2))
    .pipe(
        retry({
            count: 3,
            delay: (err, n) => {
                console.log(`  example retry #${n}: ${err.message}`);
                return timer(50 * n); // linear: 50ms, 100ms...
            },
        }),
    )
    .subscribe({
        next: (v) => console.log('  example:', v),
        error: (e) => console.log('  example gave up:', e.message),
    });
