# Phase 2.2 validation record

Validated locally on 22 September 2026. This pass finishes and documents the homepage art-direction
reset. It does not add a section, backend, deployment, standalone case study, or Phase 3 work.

## Inherited redesign verified

- Problems contains all five approved business problems as spacious numbered text rows with the
  transformations Manual → Automated, Scattered → Searchable, Raw → Useful, Generic → Purpose-built,
  and Disconnected → Structured. The five repeated infographic diagrams remain removed.
- Capabilities contains Software & Automation, Data & Analytics, AI & Knowledge Systems, and Business
  Servers & Infrastructure in an open editorial layout. All five hero labels still reach stable,
  focusable destinations: `#data-analytics`, `#software-automation`, `#business-infrastructure`,
  `#ai-knowledge`, and `#automation`.
- Selected Work preserves both anonymized Problem → Build → Result stories. Project 01 shows a server
  foundation and internal knowledge interface. Project 02 shows deliberately synthetic inconsistent
  records becoming one validated record; it does not claim client data or measured outcomes.
- How I Work, About, the native technical-detail/toolkit disclosures, the local-only enquiry form,
  footer, and all navigation destinations remain present.

## Random glass-bar cause and correction

`collectSurfaces()` registers the mobile-menu “Start a Project” CTA because it is a compact live glass
surface. The closed menu preserves its descendants' layout boxes for the opacity/visibility transition.
The renderer previously relied on default `Element.checkVisibility()` behavior after reading the CTA's
rectangle. It could therefore paint the hidden compact surface into the fixed WebGL canvas while the
DOM menu itself was invisible. In reduced motion, where rendering is event-driven, that stale refracted
rectangle could remain as the apparently random horizontal bar.

The surface pass in `src/live-scene.js` now:

- calls `checkVisibility({ visibilityProperty: true, opacityProperty: true })`;
- rejects zero-width, zero-height, and fully offscreen rectangles;
- intersects left, right, top, and bottom with the viewport for its WebGL scissor;
- disables `SCISSOR_TEST` after the surface pass;
- observes the menu's `data-open` attribute and transition completion to request a new frame; and
- exposes the painted material names as `data-painted-surfaces` only under `?inspect=1`.

The closed mobile menu also keeps `backdrop-filter: none`; blur is enabled only for `[data-open]`.

The correction was exercised through fresh live loads, repeated anchor/scroll transitions, repeated
mobile menu open/close cycles, desktop → mobile → desktop resizing, scrolling with the menu closed,
reduced-motion static redraws, the `?effects=off` CSS fallback, refresh at a deep anchor, and browser
back/forward navigation. In the 390 × 844 reduced-motion test, the compact surface was absent from
`data-painted-surfaces` while closed, present while open, and absent again after closing. No detached
glass bar was reproduced.

## Responsive and content checks

The page was checked at 320 × 760, 390 × 844, 768 × 1024, 1366 × 768, 1440 × 900, and 1920 × 1080.
At every size, document horizontal overflow was zero and checked headings, problem rows, work stories,
process content, About content, and form text stayed within their boxes. Mobile uses the intended
vertical reading order instead of compressing the desktop compositions.

Desktop and mobile reviews covered Problems, Capabilities, both Selected Work stories, How I Work,
About, and the enquiry form. The full page retains one moving botanical environment and varies density
with type, negative space, selective glass, section tone, and concrete evidence instead of repeated
technical diagrams.

## Accessibility and interaction checks

- The document retains one `h1`, ordered section `h2` headings, content `h3` headings, and the report
  evidence `h4`; no duplicate IDs were found.
- Hero capability links use real anchors with descriptive accessible names. Every destination remains
  in the document and receives keyboard focus/target emphasis.
- Native `details`/`summary` controls for both project disclosures and the About toolkit open by
  keyboard. Focus-visible styling measured as a 3px solid teal outline on the tested summary.
- The mobile toggle retains its accessible expanded state, closes with Escape, restores focus, and
  triggers the renderer update used by the bar correction.
- Form inputs retain explicit labels. Custom checkboxes and radios use complete 1px borders, distinct
  checked states, and 3px focus-visible outlines. Their measured control box is approximately
  18.4 × 18.4 CSS pixels inside labels at least 3.3rem high.
- Valid form data reaches the local confirmation message without navigation or transmission. Nothing
  is submitted to a server.
- `?motion=reduce` selected the reduced tier, kept `sceneTime` at `0.000`, and preserved static redraws
  for scroll, focus, resize, and menu-state changes.

## Renderer and performance checks

- A 1440 × 900 fresh live inspection reported `data-scene="live"`, full quality, zero horizontal
  overflow, and approximately 47.6 browser rAF callbacks per second during automated capture.
- `?effects=off` reported the fallback state and created no scene canvas.
- Browser diagnostics contained only Vite connection debug messages; no warnings or errors appeared.
- The redesign removed repeated diagram DOM/CSS rather than adding another canvas, animation loop,
  renderer, dependency, or backdrop-filter layer. The WebGL renderer still owns one canvas and five
  registered optical surfaces, painting only those currently visible.

The final production build reported 31.81 kB / 7.02 kB gzip for HTML, 37.68 kB / 9.82 kB gzip for
CSS, 5.24 kB / 2.19 kB gzip for the main JavaScript, and 12.95 kB / 5.27 kB gzip for the live scene.
Relative to the Phase 2 baseline, HTML is 0.10 kB smaller raw and gzip, CSS is 3.97 kB smaller raw
and 0.94 kB smaller gzip, main JavaScript is unchanged, and the renderer is 0.41 kB larger raw and
0.17 kB larger gzip for the visibility, clipping, menu-redraw, and inspection correction.

Automated in-app capture can affect rAF cadence, so the callback reading is recorded as a diagnostic,
not a physical-device benchmark.

## Validation commands

Run from the repository root:

```bash
npm run format
npm run validate
```

`validate` runs ESLint, Prettier check, and the Vite production build. No commit was created.
