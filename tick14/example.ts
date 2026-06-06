// Tick 14 — Custom operators
// Run:  npm run tick14:example     (or: npx tsx tick14/example.ts)
import {map, of, type OperatorFunction} from 'rxjs';

// ---- Example: a custom operator by COMPOSITION ----------------------------
// An operator is just a function: (source$) => result$.
// OperatorFunction<In, Out> is the type for exactly that shape.
// Here we build one by piping the source through existing operators.
const multiplyBy = (factor: number): OperatorFunction<number, number> => (source$) => source$.pipe(map((x) => x * factor));

console.log('--- example: multiplyBy(10) ---');
of(1, 2, 3)
    .pipe(multiplyBy(10)) // slots in exactly like a built-in operator
    .subscribe((v) => console.log('  got:', v));
// -> 10, 20, 30
