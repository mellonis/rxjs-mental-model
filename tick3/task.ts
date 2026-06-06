// Tick 3 — Async streams: interval, take, tap
// Run:  npm run tick3:task     (or: npx tsx tick3/task.ts)
import { interval, take, map, tap, filter } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK:
//
// Build a pipeline from interval(500) that:
//   1. takes the first 6 values (0,1,2,3,4,5) then completes
//   2. keeps only EVEN values
//   3. maps each to the string `value: <n>`
//   4. logs each result, and logs "complete!" when done
//
// Expected (one every ~0.5s): "value: 0", "value: 2", "value: 4", complete!
//
// Hint: think carefully about whether take goes before or after filter.
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
