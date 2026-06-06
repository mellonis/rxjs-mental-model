// Tick 7 — withLatestFrom & zip
// Run:  npm run tick7:task     (or: npx tsx tick7/task.ts)
import {of, Subject, BehaviorSubject, zip, withLatestFrom, take} from 'rxjs';

// ---------------------------------------------------------------------------
// YOUR TASK — "save grabs the current value" with withLatestFrom:
//
//   value$ holds a live number; save$ is the trigger (a save button).
const value$ = new BehaviorSubject(0);
const save$ = new Subject<string>();
//
//   1. On save$, attach the LATEST value$ using withLatestFrom.
//      save$.pipe(withLatestFrom(value$)).subscribe(([label, value]) => ...)
//      log:  `${label} -> ${value}`
//   2. Then run this exact sequence:
//        value$.next(1);
//        value$.next(2);
//        save$.next('save');   // should fire here
//        value$.next(3);
//        save$.next('save-last');   // and here
//
// Expected output (ONLY two lines — value$ changes alone produce nothing):
//   save -> 2
//   save-last -> 3
//
// Compare in your head: if you'd used combineLatest instead, how many lines?
// ---------------------------------------------------------------------------

console.log('--- your task ---');

// write your code here
