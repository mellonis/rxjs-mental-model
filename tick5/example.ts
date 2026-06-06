// Tick 5 — Subjects & hot vs cold
// Run:  npm run tick5:example     (or: npx tsx tick5/example.ts)
import { Observable, Subject } from 'rxjs';

// ---- Example A: COLD (each subscriber gets its own execution) -------------
// The factory runs once PER subscription, so each subscriber gets a different
// random number. Producer is NOT shared.
const cold$ = new Observable<number>((subscriber) => {
  subscriber.next(Math.random());
  subscriber.complete();
});

console.log('--- cold: two subscribers, two different values ---');
cold$.subscribe((v) => console.log('  A got:', v));
cold$.subscribe((v) => console.log('  B got:', v));

// ---- Example B: HOT via Subject (producer shared/multicast) ---------------
// One Subject, two subscribers. Each .next() is delivered to ALL current
// subscribers — the same value, at the same time.
console.log('--- hot: Subject multicasts the same values ---');
const hot$ = new Subject<number>();
hot$.subscribe((v) => console.log('  A got:', v));
hot$.subscribe((v) => console.log('  B got:', v));
hot$.next(10);   // both A and B receive 10
hot$.next(20);   // both A and B receive 20
