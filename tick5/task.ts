// Tick 5 — Subjects & hot vs cold
// Run:  npm run tick5:task     (or: npx tsx tick5/task.ts)
import { Subject, BehaviorSubject } from 'rxjs';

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
// === Review ===
// Plain Subject has no memory: B subscribed after 'first', so it only sees 'second'.
// BehaviorSubject replays its LATEST value, not the seed — a listener added after .next('second')
// receives 'second'. That replay is exactly cold→hot with a one-value buffer.

const chat$ = new Subject<string>();

chat$.subscribe((v) => console.log('  A got:', v));
chat$.next('first');
chat$.subscribe((v) => console.log('  B got:', v));
chat$.next('second');

const chatWithOneLastMessageForTheNewSubscriber$ = new BehaviorSubject('first');
chatWithOneLastMessageForTheNewSubscriber$.subscribe((v) => console.log('  A* got:', v));
chatWithOneLastMessageForTheNewSubscriber$.subscribe((v) => console.log('  B* got:', v));
chatWithOneLastMessageForTheNewSubscriber$.next('second');
chatWithOneLastMessageForTheNewSubscriber$.subscribe((v) => console.log('  C* got:', v));
