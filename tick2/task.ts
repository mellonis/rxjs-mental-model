// Tick 2 — Creation operators + pipe / map / filter
// Run:  npm run tick2:task     (or: npx tsx tick2/task.ts)
import { from, map, filter } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK:
//
// Start from this array:
const words = ['cat', 'elephant', 'dog', 'butterfly', 'ox', 'giraffe'];
//
// Build ONE pipeline that:
//   1. emits each word (use from)
//   2. keeps only words longer than 3 letters
//   3. transforms each kept word to UPPERCASE
//   4. logs each result
//
// Expected output: ELEPHANT, BUTTERFLY, GIRAFFE
//
// (Tip: try `v.toFixed()` here and watch TS reject it now that this is .ts —
//  that's the safety net plain .js didn't give you.)
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// filter before map = cheaper (transform only the survivors). `.subscribe(fn)` == `.subscribe({ next: fn })`.
// Thin point (TS): this is .ts on purpose — `v.toFixed()` (a Number method on a string) is a COMPILE
// error here; in plain .js it would only blow up at runtime. And if the editor shows v's type as `A`
// instead of `string` in map(), that's just how pipe renders its inferred input type-parameter — the
// real type is string (confirmed by tsc).

from(words)
  .pipe(
    filter((v) => v.length > 3),
    map((v) => v.toUpperCase()),
  )
  .subscribe((v) => console.log(v));
