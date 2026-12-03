# 3. Sequence diagrams generated from execution

Status: accepted

## Context
Hand-drawn sequence diagrams drift away from the code.

## Decision
`BookingService` records each message it sends in `trace`. `js/ui/sequence-diagram.js` turns that trace into an SVG, including `alt`, `opt` and `loop` fragments.

## Consequences
- The diagram always matches the code path that actually ran.
- Fragments only appear for the paths that were executed.
