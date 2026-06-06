// Tick 14 — Custom operators
// Run:  npm run tick14:task     (or: npx tsx tick14/task.ts)
import {map, Observable, of, type OperatorFunction, scan} from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — write a custom operator `runningAverage()`:
//
//   It takes a stream of numbers and emits the running MEAN after each value.
//   Signature:  const runningAverage = (): OperatorFunction<number, number> => ...
//
//   Hint: scan to accumulate { sum, count }, then map to sum / count.
//
//   Use it:  of(10, 20, 30).pipe(runningAverage()).subscribe(v => console.log('  avg:', v))
//
// Expected output:
//   avg: 10     (10 / 1)
//   avg: 15     ((10+20) / 2)
//   avg: 20     ((10+20+30) / 3)
//
// BONUS (optional): write the SAME operator from scratch with `new Observable`
// that subscribes to the source, tracks sum/count, and calls subscriber.next /
// .error / .complete itself. Notice how much scan + map saved you.
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// Composed runningAverage is the idiomatic form. From scratch (runningAverage2): state lives in the
// subscribe callback (per-subscription); you must RETURN $source.subscribe(...) so a downstream
// unsubscribe propagates (else the source leaks); and you forward error/complete yourself.
// (You can't push into a plain Observable — that's what a Subject is for.)

type AvgData = { sum: number, count: number };
const avg = ({sum, count}: AvgData) => sum / count;

const runningAverage = (): OperatorFunction<number, number> => ($source) => $source
    .pipe(scan(({sum, count}, n) => ({sum: sum + n, count: count + 1}), {
        sum: 0,
        count: 0
    } satisfies AvgData), map(avg));

of(10, 20, 30)
    .pipe(runningAverage())
    .subscribe((v) => console.log('  avg:', v));

const runningAverage2 = (): OperatorFunction<number, number> => {
    return ($source) => new Observable<number>((subscriber) => {
        let sum = 0;
        let count = 0;

        return $source
            .subscribe({
                next(n) {
                    sum += n;
                    count += 1;
                    subscriber.next(avg({sum, count}));
                },
                error(error) {
                    subscriber.error(error);
                },
                complete() {
                    subscriber.complete();
                }
            });
    })
}

of(10, 20, 30)
    .pipe(runningAverage2())
    .subscribe((v) => console.log('  avg2:', v));
