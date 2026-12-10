# Phase 3 validation

This record covers the two standalone anonymized case-study pages added in Phase 3. The approved
homepage remains the regression baseline.

## Commands

- `npm run format`
- `npm run validate`

## Responsive matrix

The homepage and both case-study routes were checked at representative widths of 320, 390, 768,
1366, 1440, and 1920 pixels. Checks covered horizontal overflow, heading wrapping, navigation,
glass/evidence composition behaviour, content order, and call-to-action readability.

## Routing and integration

- Both clean directory routes open directly and survive reload.
- Homepage Selected Work links open the corresponding full story.
- Browser back and forward navigation preserve expected route history.
- Phase 4 now routes both Start a Project calls to the dedicated front-end-only form and preselects
  only the relevant help categories.
- Phase 4 added `/work/`; no client-side router was introduced.

## Accessibility and semantics

- Each page has one `h1` and a logical heading sequence.
- Structural landmarks and native lists are used for the long-form narrative.
- Technical details use keyboard-operable native `details` and `summary` controls.
- Shared skip link, focus-visible treatment, mobile navigation, and Escape-to-close behaviour are
  retained.
- Decorative compositions are hidden from the accessibility tree; meaningful text remains in the
  document.
- Reduced-motion mode freezes the live scene and suppresses reveal movement while preserving all
  content.

## Renderer and fallback

- The shared WebGL scene loads on both routes when supported.
- `?effects=off` provides the static nature fallback without removing or obscuring content.
- Scene canvases remain decorative and non-interactive.

## Content and privacy

- Case Study 01 prioritizes infrastructure and operational resilience before the knowledge layer.
- Case Study 02 uses synthetic example records and explicitly communicates uncertainty.
- No client names, internal addresses, hostnames, credentials, private paths, screenshots, or
  unverified metrics are present.
- Public education wording is limited to Bachelor of Science in Computer Science, Minor in
  Statistical Methods, and degree completed in the United States.

## Browser and build result

No blocking console errors or accessibility regressions were observed in the validated routes.
Final generated asset sizes are recorded in the implementation handoff response for this phase.

## Deferred

Phase 4, a Work index, backend submission, CMS, analytics, hosting, and deployment remain out of
scope.
