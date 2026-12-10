# Business Website — Implementation Plan

**Status:** Pre-build implementation plan — v0.2  
**Goal:** Build the website in bounded, reviewable milestones. Do not attempt the entire production site in one pass.

The authoritative design source is `WEBSITE_DESIGN.md`.  
Draft public copy is in `CONTENT_DRAFT.md`.

---

## Brand assets and identity

The current approved working brand is:

> **Daley Dynamics**

Available starting asset:

- `DALEY_DYNAMICS_LOGO.png`

Implementation rules:

- Use Daley Dynamics as the visible business/site brand.
- Preserve first-person founder copy in content (`I`, `I’m Tyler`) rather than pretending the business is a large agency.
- Use the DD monogram where a compact brand mark is needed.
- Do not redesign the logo during the initial build milestone.
- It is acceptable to optimize the asset for web delivery and derive favicon/app-icon variants from the DD emblem later.

---

## Core Development Rule

> Build one milestone, validate it, report clearly, then stop for review.

Codex must not “helpfully” continue into later milestones unless explicitly instructed.

The site should be treated as a crafted business product, not a throwaway portfolio template.

---

# Phase 0 — Repository & Technical Baseline

## Objective

Create or inspect the project repository without prematurely locking visual-effect technology.

## Tasks

- Inspect existing repository if one exists.
- If starting new, propose a minimal modern web stack suitable for:
  - SEO
  - responsive layout
  - progressive enhancement
  - server-side form handling
  - strong performance
  - animation / WebGL only where justified
- Do not choose a heavy 3D stack merely because the design mentions refraction.
- Establish:
  - formatter/linter
  - basic tests where appropriate
  - semantic page structure
  - accessibility baseline
  - environment-variable handling
- Create a short technical decision record for any stack choice.

## Exit condition

A clean project can run locally and the stack choice is documented, but the full site is not yet built.

---

# Phase 1 — Visual Prototype Foundation

## Objective

Prove the design language before implementing the entire website.

## Build only

- Responsive top-level shell
- Floating glass navigation
- Hero layout
- Temporary / prototype moving nature environment
- Signature hero glass object
- Basic Natural → Structured transition into the next section
- Minimal Problems-section placeholder sufficient to test the transition
- Responsive behavior at phone, tablet and desktop widths
- Reduced-motion fallback

## Prototype priorities

Test:

1. Nature/background balance
2. Text readability
3. Glass/refraction quality
4. Hero composition
5. Scroll feel
6. Performance
7. Mobile usability

Do **not** build:

- final case studies
- enquiry backend
- attachment support
- final production content for every page
- CRM
- analytics integration
- extra pages
- a separate mobile app

## Exit condition

Tyler can run the prototype locally and judge whether the visual concept feels right.

**STOP FOR REVIEW.**

---

# Phase 2 — Homepage Structure

Only after Phase 1 is approved.

## Implement

- Problems I Solve
- Capabilities
- Selected Work shells
- How I Work
- About / Credentials
- Project Enquiry UI (front-end only at this stage if backend is not yet approved)
- Section transitions
- Navigation anchors
- Mobile layouts
- Reduced-motion behavior

Use supplied copy rather than lorem ipsum.

## Exit condition

The entire homepage exists as a coherent responsive experience with representative visuals, even if some advanced visual treatments are still simplified.

**STOP FOR REVIEW.**

---

# Phase 3 — Selected Work & Case Studies

**Implementation note:** Phase 3 uses two framework-free Vite multi-page routes:

- `/work/business-server-knowledge-system/`
- `/work/operational-analytics/`

The routes reuse the shared visual system and renderer. No `/work` index, routing framework, backend,
CMS or hosting layer is part of this phase.

## Implement

### Case Study 1

**Business Server & Internal Knowledge System**

### Case Study 2

**Operational Analytics & Automation Platform**

Requirements:

- Anonymous client presentation
- Business-first storytelling
- Optional technical depth
- Recreated/schematic visuals only
- No confidential client screenshots or implementation details
- No fabricated metrics or outcomes

## Exit condition

Both case studies are complete, readable, responsive, anonymized, and linked from the homepage.

**STOP FOR REVIEW.**

---

# Phase 4 — Remaining Core Pages

**Implementation note:** Phase 4 extends the framework-free Vite multi-page build with:

- `/work/`
- `/capabilities/`
- `/about/`
- `/start-a-project/`

All destination pages reuse the shared navigation, renderer, nature assets, typography and glass
tokens. The dedicated and homepage enquiry forms share query preselection and local-only behaviour.
No backend or transmission path is part of this phase.

Implement:

- Work
- Capabilities
- About
- Start a Project / Enquiry destination

Reuse homepage components where appropriate rather than duplicating content.

Do not add a Lab page unless explicitly requested.

**STOP FOR REVIEW.**

---

# Phase 5 — Enquiry Backend

**Implementation note:** Phase 5 uses one framework-free Node HTTP endpoint at `/api/enquiries` for
both approved forms. Server-only Nodemailer SMTP configuration, strict validation, a 16 KiB body
limit, origin checks, honeypot/timing controls, and a replaceable process-local rate limiter are
isolated under `server/`. Automated tests inject a fake mail sender and never require real SMTP.

## Objective

Turn the enquiry UI into a secure working business contact flow.

Minimum requirements:

- Server-side validation
- Spam protection
- Rate limiting
- Safe input handling
- Environment-based mail credentials
- No secrets client-side
- Clear success and failure states
- Privacy disclosure
- Minimal responsible logging

Initial destination:
`Website → secure server-side handler → Tyler's business email`

No database, uploads, CAPTCHA, hosting selection, or deployment is part of this phase.

### Attachments

Attachments are deferred unless explicitly approved.

If added:

- file type allowlist
- strict size limits
- malware / unsafe file considerations
- safe storage / forwarding strategy
- expiry / deletion policy
- privacy disclosure

**STOP FOR REVIEW.**

---

# Phase 6 — Visual Polish

Only after the content and interaction model are stable.

Potential enhancements:

- Higher-quality refractive glass
- Shared-element transitions
- Background technical overlays
- Refined cursor response
- Project-specific animation
- Device-aware effect scaling
- More sophisticated nature-scene depth

Do not sacrifice:

- readability
- responsiveness
- accessibility
- frame rate
- load time

---

# Phase 7 — Validation

Test at minimum:

## Responsive

- Narrow phone width
- Modern phone width
- Tablet
- Laptop
- Large desktop

## Browser

- Safari
- Chrome / Chromium
- Firefox where practical

## Accessibility

- Keyboard navigation
- Visible focus states
- semantic controls
- form labels
- contrast
- reduced motion
- screen-reader-relevant structure

## Performance

- initial content visibility
- animation smoothness
- image/video/media weight
- layout shift
- unnecessary JavaScript
- low-power/mobile degradation

## Security

- enquiry validation
- secret handling
- spam / abuse controls
- headers / deployment configuration where applicable

## Content

- no client identities
- no confidential data
- no placeholder copy
- no invented outcomes
- credentials correct
- business name/domain correct

---

# Phase 8 — Launch Preparation

Only after brand decisions are final.

Required:

- Final business name
- Domain
- Business email
- Favicon/logo/monogram
- Metadata
- Open Graph images
- Sitemap
- robots configuration
- contact/privacy wording
- final hosting/deployment setup
- optional analytics after privacy decision

---

# Build Discipline

Codex should report after each milestone:

1. What was changed
2. Files created/modified
3. Important implementation decisions
4. How to run/test
5. What remains intentionally deferred
6. Known issues / compromises
7. Whether the milestone exit condition passed

Codex must not:

- silently broaden scope
- rewrite the design direction
- invent final brand decisions
- disclose client details
- build a mobile app
- introduce a CMS/CRM/backend platform without need
- install a heavy rendering framework without justification
- continue past a requested milestone
