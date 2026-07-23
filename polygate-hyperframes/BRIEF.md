---
workflow: general-video
flow: automation
storyboard: no
message: "PolyGate finds the spread and takes it before you can — in milliseconds, 24/7"
aspect: 1920x1080
language: en
length: 22s
angle: concept
---

## Intent

A continuous, single-take-feeling motion piece for PolyGate, an autonomous
spread-arbitrage protocol on Polymarket. Visual style matches polygate.tech
exactly: near-black background (#0a0e0a) with a faint green radial glow,
acid-green (#7FFFA0) as the primary accent, blue (#5EC8F2) for the "NO" leg,
purple (#A78BFA) for the AI Agent, orange (#F2A65E) reserved for warnings.
Monospace type (JetBrains Mono), logo "Poly" in white + "Gate" in bold green.

The whole piece is one unbroken chain of GSAP Flip morphs — a search bar
becomes a terminal window, a dollar amount becomes a hexagon, a hexagon's
edge becomes a chart line, the chart's peak becomes text, a letter becomes
another hexagon, a hexagon becomes a point that explodes into stat cards,
the stat cards fold back into the terminal, the terminal collapses to a
point, the point unfolds into the logo. No cuts, no independent fades
between beats — the morph IS the transition. Short punch-line text inserts
(SplitText, elastic overshoot) ride on top of each beat.

## Customizations

- GSAP Flip plugin drives every shape/position/scale transformation between
  beats (search bar → terminal → hexagon → chart line → text → hexagon →
  point → stat cards → terminal → point → logo).
- SplitText for all text: char-by-char for short punch phrases, word-by-word
  for longer lines.
- Digit-roll (GSAP number tween, snap:1) for trade count / win rate / P&L.
- Deterministic "digit scramble" for the P&L flicker before the final
  number lands (no Math.random() — use a fixed pseudo-random sequence).
- Deterministic 2-frame RGB-split glitch on "WE ALREADY TOOK IT." (fixed
  keyframe offsets, not randomized).
- SVG paths with animated stroke-dashoffset for the dashed arcs (flow
  diagram) and the compound-growth chart line.
- Full exact timeline, copy, and per-beat direction as given by the user is
  authoritative — see project chat log / task list for the beat-by-beat
  spec (0:00–0:22, 10 beats). Do not re-derive or reinterpret; implement as
  specified.

## Notes

- Export target: 1920x1080, 30fps, MP4 (h264).
- Easing: elastic.out(1, 0.5) for morphs, power2.out for fades, none/steps()
  only for digit-roll and glitch moments.
- This is a from-scratch HyperFrames build, not a port — a separate
  Remotion version of a related (but not identical) PolyGate video exists
  at the repo root's `src/` for style reference only (colors, fonts, logo
  treatment already match).
- User explicitly asked to skip planning/review and go straight to a
  rendered MP4 (`storyboard: no`, `flow: automation`).
