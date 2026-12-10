# Phase 2 homepage handoff

Phase 2 extended the approved Phase 1.2 visual system into one complete homepage. Later approved
phases added case studies and core destination pages without redesigning that homepage. A real
enquiry backend and deployment remain deferred.

## Story and anchors

| Stage           | Stable anchor   | Implementation                                       |
| --------------- | --------------- | ---------------------------------------------------- |
| Hero            | `#home`         | Approved Phase 1.2 composition and live glass        |
| Problems        | `#problems`     | Five spacious typographic transformation rows        |
| Capabilities    | `#capabilities` | Four editorial, addressable capability disciplines   |
| Selected Work   | `#work`         | Two large anonymized stories with concrete evidence  |
| How I Work      | `#approach`     | One continuous five-stage path                       |
| About           | `#about`        | Founder copy, deferred credential and toolkit drawer |
| Project Enquiry | `#contact`      | Accessible front-end-only form                       |

The visual progression uses restrained section washes over the same fixed nature environment:
natural hero, light editorial Problems, dark but nature-visible Capabilities, concrete Selected
Work evidence, a simpler process, and bright open About and Enquiry areas. Glass is selective rather
than a card treatment for every block. No scroll hijacking or duplicate nature scene was added.

## Phase 1.2 primitives reused

- `--font-display`, `--font-body`, and `--font-technical` preserve the three typography roles.
- `.glass` combines with `.glass--content`, `.glass--primary`, `.glass--nav`, and the other
  established variants. Phase 2 content glass intentionally uses the CSS material without
  `data-glass`; the live renderer remains sparse.
- `--motion-hover`, `--motion-glass`, `--motion-section`, and `--motion-ease` control interaction
  and one-time section reveals.
- The existing shared scene, quality tiers, static fallback, reduced-motion branch, and five
  registered live optical surfaces are preserved. Hidden surfaces are now excluded before painting.

## Hero capability destinations

| Hero label | Destination                                 |
| ---------- | ------------------------------------------- |
| DATA       | `#data-analytics`                           |
| SOFTWARE   | `#software-automation`                      |
| SYSTEMS    | `#business-infrastructure`                  |
| AI         | `#ai-knowledge`                             |
| AUTOMATION | `#automation`, inside Software & Automation |

Capability articles are always readable. Direct targets receive a restrained border/halo emphasis;
mobile presents the same four disciplines as a clear vertical sequence. The disciplines combine
around the business problem through the copy and composition, not a generic node network.

## Reusable Phase 2 patterns

- `.journey-section` and `.section-shell`: consistent section spacing, clipping, and page width.
- `.section-intro--light` / `--dark`: the same heading system across technical and natural zones.
- `[data-reveal]`: one-time progressive enhancement; content remains visible if JavaScript fails
  and is immediate in reduced motion.
- `.problem-row`: a numbered editorial text row with a concise before-to-after transformation and
  no repeated infographic or card grid.
- `.capability-discipline`: addressable capability content in an open two-column editorial rhythm;
  each item stays legible and becomes a simple vertical sequence on mobile.
- `.project-story`: a large Problem → Build → Result narrative with concrete system evidence, proof
  labels, and a native `details` disclosure. Project 01 pairs a recognisable server foundation with a
  document/knowledge interface and explicitly names storage, access, and backups. Project 02 shows
  synthetic inconsistent records becoming one validated, structured record ready for analysis.
- `.process-path`: horizontal-to-vertical continuous sequence.
- `.glass--content` form/drawer use: readable optical panels without adding renderer surfaces.

Visual rules: do not visualize every idea, and remember that technical does not mean diagrams. No
generic AI-infographic graphics. Every diagram must communicate a real transformation, architecture,
or relationship; if a visual does not improve understanding, remove it. Prefer fewer meaningful
elements over many decorative technical shapes. Nature, typography, glass, motion, and negative space
are primary visual tools. The hero is the visual-quality benchmark for the rest of the homepage.

## Interaction contract

The fixed navigation now points to the real Work, Capabilities, About, and Start a Project pages.
It closes after selection and retains the same desktop/mobile interaction treatment.
Hero capability links use real anchors and focusable destination articles. Project technical depth
and the toolkit use native `details`/`summary`. Intersection observers only reveal content once and
observe active sections; native scrolling remains fully under visitor control.

The enquiry form uses labeled native controls, checkboxes for overlapping help types, a required
project description, and required project stage. Submission is prevented locally. After native
validation it displays: “Enquiry reviewed locally — no information was sent.” Do not change this
to a real submission without the approved Phase 5 server-side security work.

## Content and confidentiality

Both projects are broad, anonymized narratives. The diagrams are recreated abstractions and contain
no client screenshots, identities, hostnames, metrics, architecture, business rules, or fabricated
outcomes. The compact public background wording is now “Bachelor of Science in Computer Science,”
“Minor in Statistical Methods,” and “Degree completed in the United States.” No university, year,
honors, GPA, location or certification is stated.

## Phase 2.2 renderer correction

The fixed WebGL scene paints registered glass rectangles after drawing the shared nature framebuffer.
The compact CTA inside the closed mobile menu retained a rectangle for transition layout, while the
old visibility guard did not explicitly test CSS opacity and visibility. That allowed a hidden CTA to
leave a detached refracted bar in the canvas. The renderer now filters hidden, transparent, zero-size,
and offscreen surfaces; clips every scissor edge; resets scissor state; and redraws on menu state and
transition changes. See `docs/phase-2.2-validation.md` for the reproduction matrix.
