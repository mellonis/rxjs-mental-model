// Tick 5 — Subjects & hot vs cold
// Run:  npm run tick5:task     (or: npx tsx tick5/task.ts)
import { Observable, Subject, BehaviorSubject } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK:
//
// Demonstrate that a plain Subject has NO memory (late subscribers miss values).
//
//   1. Create a Subject<string> called chat$
//   2. Subscribe a listener "A" that logs:  A: <value>
//   3. chat$.next('first')
//   4. THEN subscribe a listener "B" that logs:  B: <value>
//   5. chat$.next('second')
//
// Expected output:
//   A: first
//   A: second
//   B: second        <-- B never sees 'first', it subscribed too late
//
// Bonus (optional): swap Subject for BehaviorSubject('first') and see B catch up.
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
