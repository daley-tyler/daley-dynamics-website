# Phase 2 validation record

Validated locally on 22 September 2026 against the Phase 2 homepage brief.

## Automated project validation

`npm run validate` passed:

- ESLint: passed
- Prettier formatting check: passed
- Vite production build: passed
- Automated type check: not configured
- Automated test suite: not present

Production output after Phase 2:

| Output           |      Raw |                               Gzip |
| ---------------- | -------: | ---------------------------------: |
| HTML             | 31.91 kB |                            7.12 kB |
| CSS              | 41.65 kB |                           10.76 kB |
| Main JavaScript  |  5.24 kB |                            2.19 kB |
| Live-scene chunk | 12.54 kB |                            5.10 kB |
| Michroma WOFF2   | 17.90 kB | asset already present in Phase 1.2 |

Compared with the recorded Phase 1.2 build, application HTML/CSS/JavaScript grew by about
46.10 kB raw and 9.96 kB gzip. No Phase 2 dependency was added. Existing nature, fern, logo and
font assets were reused.

## Responsive review

The live page was checked at 320×760, 390×844, 768×1024, 1366×768, 1440×900, and 1920×1080.
At every width the document reported zero horizontal overflow and no heading text overflow.

- 320/390: compact menu, three-line hero, vertical problem rows, connected vertical capability
  model, full-width project stories, vertical process path, single-column founder content and form.
- 768: full navigation fits, capability system uses its connected two-by-two composition, project
  stories and the process remain readable without shrinking labels.
- 1366/1440/1920: asymmetric hero, connected capability network, two-column project schematics,
  horizontal process path, and split enquiry layout all remain intact.

Decorative hero orbits and offscreen SVG paths extend beyond the viewport by design but are clipped
by their containing sections; they do not create horizontal scrolling or hide content.

## Interaction and accessibility review

- Semantic section headings form one hierarchy with one `h1` and stage `h2` headings.
- Hero DATA navigation activated `#data-analytics`, focused its destination, and applied the target
  emphasis. All five destinations exist in real capability content.
- Mobile Menu opened, exposed its links, navigated to Selected Work, and closed with
  `aria-expanded="false"`.
- Project technical depth and Technical Toolkit opened from the keyboard through native summaries.
- Form controls expose names through labels/legends. Choice and stage label targets are at least
  52 CSS px tall; primary buttons are at least 55 CSS px tall.
- A fully valid dummy enquiry produced the local-only confirmation and made no network submission.
- Reduced-motion QA held scene time at `0.000` and rendered the scene only for layout/focus changes.
- CSS fallback (`?effects=off`) preserved all content and interactions without a canvas.
- Browser console contained no warnings or errors after navigation and interaction checks.

This was a manual semantic and visual accessibility pass, not a formal WCAG audit or automated
contrast certification.

## Rendering and performance

Phase 2 adds no canvas, shader, particle system, or continuous animation loop. The shared Phase 1.2
renderer still tracks five optical surfaces. New diagrams are CSS/inline-SVG and section reveals run
once through an IntersectionObserver.

Observed in the local in-app browser:

| Viewport              | Quality      | Page rAF | Scene FPS | JS submission/frame |
| --------------------- | ------------ | -------: | --------: | ------------------: |
| 768×1024              | Standard     |     60.0 |      60.0 |             0.19 ms |
| 1440×900              | Full         |     59.5 |      60.4 |             0.51 ms |
| 768×1024, effects off | CSS fallback |     60.0 |       n/a |                 n/a |

These diagnostics are useful comparisons, not guarantees for all hardware. Physical-device Safari,
Chrome, and Firefox testing remains appropriate before production launch.

## Scope confirmation

No real backend, email sending, upload, standalone case-study route, confidential client content,
analytics, deployment, or Phase 3 work was added.
