# Daley Dynamics visual system — Phase 1.2

This began as the Phase 1.2 implementation handoff and remains the visual-system contract for the
completed Phase 2 homepage and later work. Keep the approved composition, copy, logo, natural
setting, and responsive web structure. Phase 2 usage patterns are documented in
`docs/phase-2-homepage.md`.

## Three typography roles

| Role      | Token / class                                 | Font                                                             | Use                                                             |
| --------- | --------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| Display   | `--font-display`, `.type-display`, `h1`, `h2` | Michroma Regular 400                                             | Hero, major section headings, short brand statements            |
| Body      | `--font-body`, `.type-body`                   | Avenir Next → Avenir → Segoe UI → Helvetica → Arial → sans-serif | Paragraphs, navigation, buttons, forms, small subheadings       |
| Technical | `--font-technical`, `.type-technical`         | SFMono-Regular → Roboto Mono → Consolas → monospace              | Embedded links, uppercase capability labels, technical metadata |

Michroma's broad squared curves echo the logo and Neuropol X reference without stencil cuts,
neon effects, or uppercase-only styling. Do not apply it to paragraphs, normal navigation,
form labels, or small technical text. Do not synthesize bold: the supplied face is Regular 400.
Use the body face for minor headings such as the existing problem title.

Source: [Michroma upstream](https://github.com/googlefonts/Michroma-font), distributed through
`@fontsource/michroma` 5.3.0. License: SIL Open Font License 1.1. The unmodified license is
included at `public/licenses/Michroma-OFL.txt` and copied into builds. Only the Latin WOFF2
(17.90 kB) is loaded, from this site's own build assets. `font-display: swap` keeps content
available. No Neuropol X file was supplied or used. No runtime Google Fonts request occurs.

The body and technical stacks are intentionally unchanged. Their actual face depends on the
device's installed fonts; don't claim SF Mono is bundled. Preserve the technical labels' 600
weight, wide tracking, dark ink, and fine daylight halo.

## Phase 2.2 editorial art direction

The hero is the visual-quality benchmark for the rest of the homepage. Nature, typography, glass,
motion, and negative space are the primary visual tools. They should make the site feel natural,
premium, technically credible, and composed rather than decorated.

- Do not visualize every idea.
- Technical does not mean diagrams.
- No generic AI-infographic graphics.
- Every diagram must communicate a real transformation, architecture, or relationship.
- If a visual does not improve understanding, remove it.
- Prefer fewer meaningful elements over many decorative technical shapes.

When a diagram is justified, give it one obvious reading order and use technical labels only as
supporting information. It must remain understandable when a horizontal desktop composition becomes
a simpler vertical mobile flow. Grids, connector lines, nodes, charts, and motion are not visual
filler: keep them only when they explain a real state, step, boundary, or connection.

## Files and ownership

- `src/styles.css`: established page layout and structural responsive rules.
- `src/visual-system.css`: authoritative Phase 1.2 typography, material tokens, reusable classes,
  interactive labels, foliage fallback and visual refinements. It loads after the layout CSS.
- `src/live-scene.js`: optional scene lifecycle, quality tiers, mesh instances, DOM surface registry.
- `src/scene-shaders.js`: stem deformation, scene shading and optical refraction GLSL.
- `src/main.js`: semantic page behavior and nonblocking enhancement startup.
- `src/case-study.css`: Phase 3 editorial case-study compositions and responsive simplification.
- `src/case-study.js`: small case-study style entry that reuses the shared secondary-page shell.
- `src/site-page.js`: secondary-page navigation, reveal, reduced-motion, QA and renderer startup.
- `src/core-pages.css`: Phase 4 Work, Capabilities, About, and enquiry-page compositions.
- `src/core-page.js`: Phase 4 style entry and optional shared enquiry initialization.
- `src/enquiry-form.js`: category preselection, accessible submission states, and shared backend
  integration for both forms.

## Reusable glass materials

Compose `.glass` with one material class. Layout (size, positioning, radius) stays with the
component. Add `data-glass="material-name"` only when live scene refraction is useful.
Controls must remain real links/buttons. Text and focus styling always stay in normal DOM.

| Class               | Intended purpose                           | Refraction / bevel (CSS px) | CSS density              |
| ------------------- | ------------------------------------------ | --------------------------- | ------------------------ |
| `.glass--nav`       | Floating navigation surface                | 4 / 12                      | 0.38, 0.62 when scrolled |
| `.glass--content`   | Future readable panels/drawers/form groups | 3 / 18                      | 0.68                     |
| `.glass--showcase`  | Hero or a major visual transition          | 30 / 58                     | 0.035                    |
| `.glass--primary`   | Main action                                | 8 / 15                      | 0.46, green tint         |
| `.glass--secondary` | Supporting action                          | 5 / 12                      | 0.22                     |
| `.glass--compact`   | Navigation action                          | 8 / 15                      | 0.46, green tint         |

Example for a later approved component:

```html
<a class="button glass glass--primary" data-glass="primary" href="#approved-target">
  Action label <span aria-hidden="true">→</span>
</a>
```

`--glass-tint` is an RGB tuple; `--glass-density` controls translucency; `--glass-blur` is the
CSS fallback/native backdrop blur. `--glass-border`, `--glass-shadow`, and `--glass-reflection`
define silver edges and depth. `--teal`, `--green`, `--ink`, and `--ink-soft` define the palette.
Hierarchy comes from density, tint, edges, and type weight, never an opaque black fill.

The content material exists as a reusable primitive only. No content cards, drawers, or enquiry
controls were built in this milestone.

## Live rendering contract

One decorative WebGL 1 canvas belongs to `.environment`; the rest of the site is semantic DOM.
There is no rendering library, 3D scene graph, DOM screenshot library, or per-control WebGL context.
The renderer imports after two animation frames, so navigation, text and controls paint first.

Each frame:

1. Render the static original landscape and deformed transparent fern meshes into a single
   offscreen framebuffer, including the text-readability light wash.
2. Draw that complete current frame to the screen.
3. Read visible `[data-glass]` viewport rectangles and CSS corner radii.
4. Scissor to each surface and sample the **same current framebuffer** through a curved optical
   displacement. No surface owns a second landscape image or frozen scene snapshot.
5. Normal DOM paints readable text, highlights, controls and focus outlines above the scene.

The bottom/top texture-coordinate flip is handled explicitly when sampling the framebuffer.
CSS corner-radius normalization is mirrored in the renderer so pill and organic boundaries
match. CSS 3D tilt was removed from the outer lens; pointer movement changes refraction and
embedded text depth instead. This keeps hit targets and optical boundaries aligned.

Important boundary: this framebuffer contains the **nature environment**, not arbitrary HTML
text, videos, or future panels. Ordinary DOM behind navigation receives native CSS backdrop
blur; it is not captured into the shader. Do not present this as a general DOM-refraction API.
Future material over meaningful DOM content should use the CSS material, or explicitly extend
the shared scene composition. Never duplicate content into a hidden screenshot just to fake it.

Refraction remains screen-coordinate aligned as glass surfaces scroll. The sky/landscape is
fixed; only foliage has up to 2.5% viewport-height scroll depth. Rectangles are refreshed on
every rendered frame; page scroll remains native. Newly inserted surfaces require a resize
or a deliberate registry refresh in a future implementation (current content is static).

### Hidden-surface clipping and the mobile-menu bar fix

The renderer registry includes the mobile navigation CTA because it carries `data-glass="compact"`.
The closed mobile menu deliberately retains layout boxes for its transition, so a bounding rectangle
alone cannot determine whether that CTA should be refracted. The earlier visibility test used the
default `checkVisibility()` behavior, which could admit the hidden or transparent CTA. Its DOM was
invisible while its refracted rectangle remained in the fixed scene canvas, appearing as a detached
horizontal glass bar.

Before painting a surface, `src/live-scene.js` now:

1. checks CSS `visibility` and `opacity` explicitly with `checkVisibility()`;
2. rejects zero-height and fully offscreen rectangles as well as zero-width rectangles;
3. intersects all four rectangle edges with the viewport before setting the WebGL scissor; and
4. disables `SCISSOR_TEST` after the surface pass so no clip state leaks into the next frame.

The renderer also observes the mobile menu's `data-open` attribute and its transition completion.
That forces a fresh static render in reduced-motion mode as the menu opens or closes. The closed menu
does not run a native backdrop filter; it is enabled only for `[data-open]`. With `?inspect=1`, the
scene canvas exposes `data-painted-surfaces` so QA can prove that `compact` is absent while the mobile
menu is closed and present only while it is visible.

### Shader parameters

- `--glass-refraction`: peak inward bend, in CSS pixels; scaled by the bevel profile.
- `--glass-edge-width`: falloff length for the curved edge, in CSS pixels.
- `--glass-chromatic`: subtle RGB sample separation, in CSS pixels; showcase only, full tier only.
- `--glass-reflection-strength`: silver reflection contribution from 0 to 1.
- `edgeDistance`: approximate signed distance to the DOM's four elliptical rounded corners.
- `exp(-distance / bevelWidth)`: edge curvature profile; smooth 4px ramp prevents a hard jump.
- Interior lens power is 0.38 times refraction; pointer influence is 0.18 times refraction.
- Pointer coordinates ease 12% toward their target each frame; no autonomous lens wobble.

Do not add many full-screen shaders for individual controls. Reuse the framebuffer and keep
optical surfaces sparse. Existing controls have no large hover transform.

## Botanical motion

The landscape image is still. The old pan/zoom/rotating-wallpaper technique is no longer active.
One transparent fern asset is instanced with different size, placement, illumination, phase,
fixed orientation and mirroring. A grid of 18 × 28 cells per frond bends in the vertex shader.

The stem base is fixed. Displacement increases quadratically with height. Wind combines three
low-frequency sine terms (0.49, 0.83, 0.19 radians/second) with different phase offsets, so plants
do not move together. Tip travel is 1.9% of frond height, reduced on lighter tiers. Local leaflet
response is one tenth of that amplitude; the plant never moves as a rigid image about its center.
This is a lightweight procedural botanical approximation, not filmed foliage or a physics solver.

The CSS-only fallback uses two independent transparent foliage layers with stem-root transform
origins, different 13/17-second periods and small skew/rotation. It is intentionally simpler than
the mesh bend. The background photograph never moves in either path.

Asset: `public/assets/fern-frond.webp`, 768 × 1152, ~262 KiB. Generated with built-in ImageGen,
then resized and encoded to WebP with its alpha preserved. Existing nature and logo assets remain.
See `docs/asset-provenance.md` for the full generation prompt.

## Motion and quality tiers

| Tier        | Selection                        | Pixel ratio cap | Fronds | Dispersion / motion                                     |
| ----------- | -------------------------------- | --------------- | ------ | ------------------------------------------------------- |
| Full        | ≥1200px                          | 1.25            | 6      | Fine optical separation; full subtle sway               |
| Standard    | 600–1199px                       | 1               | 4      | No dispersion; 85% sway amplitude                       |
| Lightweight | <600px, or sustained slow frames | 0.85            | 3      | No dispersion; 70% sway amplitude                       |
| Reduced     | `prefers-reduced-motion: reduce` | 1               | 3      | Still scene; render only on layout/scroll/focus changes |

Total render buffer is capped at 3.2 million pixels. Hidden tabs pause rendering. Three
consecutive measured windows below 42fps select lightweight for the rest of the page session.
This is a conservative fallback, not a reliable hardware benchmark: background throttling and
automation capture can affect rAF cadence. Resizing preserves an already selected fallback.

Shared timings: `--motion-hover: 180ms`, `--motion-glass: 260ms`,
`--motion-section: 760ms`, `--motion-ease`. Reduced motion disables entrance/hover transitions,
pointer depth and animated wind; the lens continues to show the current static scene on scroll.

## Embedded capability links

| Label      | Stable target              | Eventual destination              |
| ---------- | -------------------------- | --------------------------------- |
| DATA       | `#data-analytics`          | Data & Analytics                  |
| SOFTWARE   | `#software-automation`     | Software & Automation             |
| SYSTEMS    | `#business-infrastructure` | Business Servers & Infrastructure |
| AI         | `#ai-knowledge`            | AI & Knowledge Systems            |
| AUTOMATION | `#automation`              | Automation content                |

These IDs now belong to real capability content in the Phase 2 homepage. The glass nav has an
accessible name; each anchor has a descriptive accessible label. All hit
areas are at least 44 × 44 CSS pixels. Only link areas get a pointer cursor. Focus uses a thin
teal oval and underline; hover changes clarity/halo without a button background or scale.
Reflection overlays are `pointer-events: none` so they cannot intercept links.

## Failure behavior and QA

The CSS environment and material classes work before/without the renderer. Asset, shader,
allocation, render and WebGL context failures remove the canvas and restore that fallback.
No labels or content exist only in a canvas. No UI depends on shader success.

Local QA switches (no visible product controls):

- `?effects=off`: exercise CSS fallback without creating a WebGL context.
- `?motion=reduce`: mirror the reduced-motion CSS and renderer branch without changing the OS.
- `?inspect=1`: record browser rAF cadence in `html[data-raf-fps]`, including with effects off.

Read `html[data-scene]`, `html[data-quality]` and `.scene-canvas` data attributes for diagnostics.
Reported `cpuMs` is JavaScript submission cost, **not GPU time**. Report measured pacing honestly;
do not infer that a responsive screenshot proves performance on a physical low-end phone.

Run `npm run validate`. Check 320, 390, 768, 1366, 1440 and 1920px widths, keyboard link activation,
touch-size targets, live foliage crossing the lens, native scrolling, the fallback, reduced motion,
and browser console. Follow `docs/phase-2-validation.md` for the full Phase 2 record and
`docs/phase-2.1-validation.md` for the earlier visual-polish record. The final Phase 2.2 art-direction
and renderer regression record is in `docs/phase-2.2-validation.md`.
