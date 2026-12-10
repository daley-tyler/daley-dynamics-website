# Phase 4 validation

This record covers the Work, Capabilities, About, and Start a Project pages, plus regression checks
for the approved homepage and two case studies.

## Responsive matrix

All seven routes were checked at 320, 390, 768, 1366, 1440, and 1920 pixel widths. Every tested
combination reported zero horizontal overflow, one `h1`, no duplicate IDs, and no clipped main text
or controls. Mobile uses vertical storytelling and single-column form controls rather than scaled
desktop compositions.

## Navigation and routing

- All primary navigation links use the real destination pages.
- Work links to both case studies; both case-study back links return to Work.
- Capability evidence links reach the correct case study, and case-study capability links return to
  the relevant anchored capability.
- Direct deep-link refresh, browser back, and browser forward retain the expected route and content.
- Every route returns successfully from the local Vite server.

## Forms

- Homepage quick enquiry and dedicated project enquiry use the same front-end-only behaviour.
- Known `?help=` values are visibly preselected; visitors can change or remove them.
- Native required-field and email validation remains active.
- Valid review leaves the URL unchanged, moves focus to the live status, and displays “Enquiry
  reviewed locally — no information was sent.”
- Review controls are `type="button"`; without JavaScript they cannot submit or navigate. No action
  endpoint, fetch request, email, storage, or third-party form service was added.

## Accessibility

- Every document has one `h1`, a logical heading sequence, primary `main`, labelled navigation, and a
  footer landmark.
- Mobile navigation exposes `aria-expanded`, closes with Escape, and restores focus to the toggle.
- Native controls and labels remain programmatically associated. Checkbox and radio states are both
  visible and editable.
- Key mobile controls measured at least 45 CSS pixels high.
- Native case-study technical disclosures remain keyboard-operable with a visible 3px focus outline.

## Renderer and motion

- The shared renderer remains one decorative canvas per document.
- Reduced-motion mode keeps scene time at `0.000` and updates visible glass surfaces when the mobile
  menu changes state.
- The closed mobile menu excludes its compact CTA from painted surfaces; opening includes it and
  closing removes it again.
- `?effects=off` creates no canvas and preserves the CSS nature background and all semantic content.

## Content checks

- Education appears exactly as Bachelor of Science in Computer Science, Minor in Statistical
  Methods, and Degree completed in the United States.
- No portrait was invented or generated.
- No fake projects, client identities, confidential infrastructure details, private data, or
  measured-result claims were added.

## Commands

- `npm run format`
- `npm run validate`
- `git diff --check`

Final production bundle sizes are recorded in the Phase 4 implementation handoff.

## Deferred

Phase 5 and all real submission, backend, email, attachment, spam protection, persistence, hosting,
deployment, analytics, CMS, authentication, and portal work remain deferred.
