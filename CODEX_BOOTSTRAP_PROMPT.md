# Codex Bootstrap Prompt — Business Website

You are starting implementation of my business website.

Before changing anything, read these files in full and treat them as authoritative:

1. `WEBSITE_DESIGN.md`
2. `CONTENT_DRAFT.md`
3. `IMPLEMENTATION_PLAN.md`

## Important context

This is not a generic developer portfolio.

The site is intended to generate business enquiries for work spanning:

- Software & Automation
- Data & Analytics
- AI & Knowledge Systems
- Business Servers & Infrastructure

The visual identity is based around a living moving-nature environment with clear/refractive liquid-glass UI. The experience should progress from:

**Natural → Structured → Technical → Natural**

Nature remains present even during technical sections. Do not turn the site into a black hacker/terminal aesthetic.

Client work must remain anonymized. Do not expose or invent client names, internal details, private data, metrics, screenshots, credentials, network information, or unmeasured outcomes.

This is a responsive website, not a mobile app. It must work very well on phones, but desktop/laptop is allowed to receive richer visual effects.

## Brand

The approved working brand for the website is:

`Daley Dynamics`

Use the provided logo asset `DALEY_DYNAMICS_LOGO.png` as the starting logo. The compact emblem/monogram is `DD`. The site should visibly use **Daley Dynamics** as the business name while the copy can still say **I’m Tyler** in the About section.

## Your task for this run

Complete **Phase 0 and Phase 1 only** from `IMPLEMENTATION_PLAN.md`.

Do not build the full production website.

### Phase 0

- Inspect the current repository and report its state.
- If the repository is empty/new, choose a minimal modern web stack appropriate for this site and explain the choice before relying on it heavily.
- Keep the architecture simple and maintainable.
- Set up the project so it runs locally.
- Establish basic formatting/linting/accessibility conventions.
- Do not install a heavy WebGL/3D library unless it is genuinely needed for the prototype.

### Phase 1

Build a visual prototype containing:

- Daley Dynamics brand treatment in the navigation / hero using the provided logo asset

- Responsive page shell
- Floating glass navigation
- Hero with:
  - headline: `Systems built around your business.`
  - supplied supporting copy
  - `Explore my work ↓`
  - `Tell me what you need →`
- Moving natural background / prototype environment
- Signature refractive/liquid-glass hero object
- Basic first-scroll transition toward the Problems section
- A minimal Problems-section placeholder sufficient to judge the transition
- Phone/tablet/desktop layouts
- `prefers-reduced-motion` fallback
- Graceful fallback if advanced glass effects are unsupported or too expensive

### Prototype goal

I need to judge:

1. Whether the moving nature background feels right
2. Whether the glass looks convincing
3. Whether text remains readable
4. Whether the page feels premium rather than gimmicky
5. Whether the hero composition works
6. Whether scrolling feels natural
7. Whether the responsive phone layout is genuinely usable
8. Whether performance is acceptable

The prototype does not need to solve every final visual effect. Prefer a strong, maintainable approximation over an unstable trick.

## Scope restrictions

Do NOT implement yet:

- full homepage
- complete case studies
- enquiry backend
- file attachments
- CRM
- analytics
- final domain
- a Lab page
- extra services not in the specification
- a mobile app
- fake client metrics
- confidential client-specific content

Do not use lorem ipsum where `CONTENT_DRAFT.md` already supplies wording.

Do not continue to Phase 2.

## Validation

Before finishing this run:

- Run the project's available lint/type/test/build checks.
- Check the layout at representative narrow-phone, tablet and desktop widths.
- Verify basic keyboard navigation.
- Verify reduced-motion behavior.
- Check that the primary hero content does not depend on the advanced effect loading successfully.
- Note any visual effect that should be revisited after I review the prototype.

## Final response format

Return:

### A. Repository state before changes

### B. Files created/changed

### C. Technical choices and why

### D. What the prototype currently does

### E. Validation performed and results

### F. Known limitations / visual compromises

### G. Exact local command(s) for me to run it

### H. Explicit confirmation that you stopped after Phase 1

Do not commit unless I explicitly ask you to.
