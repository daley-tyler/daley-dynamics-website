# Phase 4 core pages

Phase 4 completes the public multi-page front end without changing the approved homepage or case
study art direction and without beginning the enquiry backend.

## Routes and purposes

- `/work/` — meaningful project evidence and the gateway to both full anonymized case studies.
- `/capabilities/` — practical detail across Software & Automation, Data & Analytics, AI & Knowledge
  Systems, and Business Servers & Infrastructure.
- `/about/` — founder positioning, working philosophy, confirmed education, and restrained technical
  breadth.
- `/start-a-project/` — a calmer, detailed version of the existing project enquiry.

The existing homepage and both case studies remain independent semantic documents. All seven routes
are declared as Vite multi-page inputs; no client router, major framework, CMS, or backend was added.

## Navigation and cross-linking

The global navigation now uses `/`, `/work/`, `/capabilities/`, `/about/`, and
`/start-a-project/` on every page. The brand returns home. Case-study back links return to Work.

Work links to both case studies. Capability areas link to the relevant evidence and carry optional
category preselection into Start a Project. Case studies link back to their capability areas and
send their relevant category combination to the dedicated enquiry.

## Page compositions

### Work

Each project receives a full-height editorial story and a meaningful three-stage transformation.
The presentation avoids a generic portfolio-card grid and does not invent future projects or
“coming soon” placeholders.

### Capabilities

Four asymmetric sections form an editorial progression around one shared premise: real business
problems can cross several disciplines. Lists are practical and business-facing; AI remains one tool
among several, while business servers and infrastructure remain first-class work.

### About

The page stays founder-led while reserving first-person language for genuine founder context. It
works without a photograph and does not create a stock or generated person. Confirmed education
appears compactly, and the toolkit uses grouped text without percentages, ratings, or unsupported
expertise claims.

### Start a Project

The form uses the approved contact, help type, project context, and stage fields. It deliberately
omits budget and attachments. A short reassurance section shows that useful enquiries can begin with
plain business situations rather than a technical specification.

## Shared implementation

- `src/site-page.js` owns navigation, reveal, reduced-motion, QA, and renderer startup for secondary
  pages and case studies.
- `src/core-pages.css` owns Phase 4 editorial and responsive compositions.
- `src/enquiry-form.js` owns query preselection and the local-only review response for both forms.
- `src/live-scene.js`, shaders, nature assets, typography, and glass tokens remain shared and
  unchanged in purpose.

## Query preselection

`?help=` accepts comma-separated existing checkbox values such as `infrastructure,ai` or
`data,software,automation`. Known values become visibly checked native controls. Unknown values are
ignored. Every selection remains editable and removable by the visitor.

## Front-end-only boundary

Both forms use a non-submit review button, run native browser validation locally, and display
“Enquiry reviewed locally — no information was sent.” The form event is also prevented as a
progressive-enhancement safeguard. No request is sent, no data is stored, and no API, email service,
credentials, CAPTCHA, attachments, CRM, or backend endpoint exists. Without JavaScript the review
button cannot submit or navigate.

## Deferred

Phase 5 submission, server validation, spam protection, rate limiting, email, storage, privacy
wording, hosting, deployment, analytics, CMS, authentication, client portal, Lab, and additional case
studies remain out of scope.
