# Phase 2.1 homepage visual-polish validation

Validated locally on 22 September 2026. This pass changed only homepage composition, semantic
diagram markup, CSS visuals, and documentation. It did not change the approved hero, navigation,
copy, section order, live-scene renderer, motion system, routes, or enquiry behavior.

## Visual changes reviewed

- The five Problems visuals now show explicit before-to-after states: repeated steps to one flow,
  scattered files to a search index, irregular rows to structured information, mismatched shapes
  to a fitted solution, and ad hoc systems to a central structure.
- Project 01 now reads as Documents → Central server → Controlled access → Knowledge.
- Project 02 now reads as Raw data → Validate → Structure → Usable output.
- The large decorative Problems SVG was removed. Section grids are quieter and the project
  diagrams no longer use decorative grid backgrounds.
- Project flows become vertical on phone layouts instead of shrinking the desktop architecture.

## Responsive review

The live page was checked at 320×800, 390×844, 768×1024, 1366×768, 1440×900, and
1920×1080 with reduced motion enabled for consistent visual comparison.

- Every viewport reported `documentElement.scrollWidth === innerWidth`.
- No `h1`, `h2`, or `h3` reported text overflow.
- No visual-state or project-flow label reported clipping or horizontal overflow.
- Problems remain readable as stacked text, diagram, and transformation at phone widths.
- Selected Work uses vertical four-stage flows on phones and horizontal four-stage flows from
  tablet upward.
- Project narratives, proof labels, and disclosures remain in their approved order.

## Reduced motion, fallback, and console

- `?motion=reduce&inspect=1` selected the reduced tier, held scene time at `0.000`, and retained
  five shared optical surfaces.
- `?effects=off` retained the complete page without creating a scene canvas.
- The final reduced-motion browser check reported no console warnings or errors.

## Build and performance impact

`npm run validate` passed after the polish pass. Production output:

| Output           |      Raw |     Gzip | Change from Phase 2 raw / gzip |
| ---------------- | -------: | -------: | -----------------------------: |
| HTML             | 34.39 kB |  7.18 kB |               +2.48 / +0.06 kB |
| CSS              | 45.12 kB | 11.48 kB |               +3.47 / +0.72 kB |
| Main JavaScript  |  5.24 kB |  2.19 kB |                      unchanged |
| Live-scene chunk | 12.54 kB |  5.10 kB |                      unchanged |
| Michroma WOFF2   | 17.90 kB |        — |                      unchanged |

Phase 2.1 adds no dependency, canvas, shader, request, continuous animation loop, or renderer
surface. The production JavaScript and live-scene chunks are byte-size unchanged from Phase 2.
The added HTML and CSS implement the clearer semantic transformations and responsive flow states.

The in-app browser's current automated rAF capture ran at roughly 14–17 fps for both the live scene
and the CSS-only fallback, so that session was globally throttled and is not a meaningful graphics
regression measurement. Renderer code was not changed. The previously recorded Phase 2 physical
render-path measurements remain the valid baseline; physical-device testing is still appropriate
before launch.

## Scope confirmation

No Phase 3 work, separate page, backend, deployment, analytics, client-specific detail, or commit
was added.
