# Tick 10 — `shareReplay` (multicast + replay)

> Run: `npm run tick10:example` · `npm run tick10:task`

## Concept
Cold Observables re-run the producer per subscriber (Tick 5) — a disaster for real side effects.
`shareReplay(n)` (1) **multicasts** — runs the source **once** and shares it (makes it hot), and
(2) **replays** the last `n` values to **late** subscribers via an internal `ReplaySubject`, without
re-running the source.

## Example (`example.ts`)
A side-effecting `defer` source runs **twice** for two subscribers (no share).

## Task (`task.ts`)
Wrap it in `shareReplay(1)`: the source runs **once**; A, B, and a late C all get the value.

## Key insights
- The standard "fetch once, share everywhere" tool (one HTTP call feeding many consumers).
- Late subscriber C — even subscribing after the source completed — still gets the buffered value.
- **Leak gotcha:** default `shareReplay(1)` keeps the source + buffer alive forever (fine for a
  completing HTTP call, leaks for an infinite source). Use
  `shareReplay({ bufferSize: 1, refCount: true })` to tear down when subscribers hit zero.
