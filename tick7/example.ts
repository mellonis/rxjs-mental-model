// Tick 7 — withLatestFrom & zip
// Run:  npm run tick7:example     (or: npx tsx tick7/example.ts)
import {of, zip} from 'rxjs';

// ---- Example: zip (pair strictly by index) --------------------------------
// 1st-with-1st, 2nd-with-2nd... waits for both. Unmatched extras are dropped.
console.log('--- example: zip ---');
const letters$ = of('a', 'b', 'c');
const nums$ = of(1, 2, 3, 4);
zip(letters$, nums$).subscribe(([letter, n]) => console.log('  zipped:', letter, n));
// -> a 1, b 2, c 3   (the 4 has no partner, so it's dropped)
