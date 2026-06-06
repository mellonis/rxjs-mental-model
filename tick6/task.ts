// Tick 6 — Combination operators: merge, combineLatest, withLatestFrom, zip
// Run:  npm run tick6:task     (or: npx tsx tick6/task.ts)
import { BehaviorSubject, combineLatest } from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — a live "full name" view with combineLatest:
//
//   1. first$ = new BehaviorSubject('Ada')
//   2. last$  = new BehaviorSubject('Lovelace')
//   3. combineLatest([first$, last$]) and log `${first} ${last}`
//      (destructure the emitted array: ([first, last]) => ...)
//   4. last$.next('Byron')
//   5. first$.next('Augusta')
//
// Expected output:
//   Ada Lovelace      <- emits immediately: both BehaviorSubjects have a value
//   Ada Byron         <- last$ changed, first$ still latest 'Ada'
//   Augusta Byron     <- first$ changed, last$ still latest 'Byron'
//
// Think about WHY it emits right away here. (Hint: what would happen if these
// were plain Subjects instead of BehaviorSubjects?)
// ---------------------------------------------------------------------------

console.log('--- your task ---');
// === Review ===
// Emits immediately because both BehaviorSubjects are pre-seeded (plain Subjects would stay silent
// until both fired once). combineLatest emits a POSITIONAL array — note [last$, first$] paired with
// ([last, first]); you read it back by position, not by name.

const first$ = new BehaviorSubject('Ada');
const last$ = new BehaviorSubject('Lovelace');
combineLatest([last$, first$]).subscribe(([last, first]) => console.log(`${first} ${last}`));
last$.next('Byron');
first$.next('Augusta');
