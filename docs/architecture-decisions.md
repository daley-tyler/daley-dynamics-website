# Architecture decisions — Phase 0

## ADR-001: Vite with semantic HTML, CSS, and small progressive JavaScript

**Status:** Accepted for the Phase 1 prototype.

The repository began as a planning pack with no application, package manifest, or Git history.
The prototype uses Vite as a thin development/build layer over framework-free HTML, CSS, and
JavaScript.

Why:

- The current deliverable is one highly crafted page slice, so a component framework would add
  weight without improving the visitor experience.
- Semantic HTML is immediately crawlable and remains visible if JavaScript fails.
- A future enquiry endpoint can be added behind the static front end after hosting and backend
  requirements are decided; no client-side secret handling is introduced now.
- The project can move to a server-rendered framework later if multiple pages or content
  workflows justify it. The assets, tokens, and progressive effects remain portable.

## ADR-002: Layered imagery and CSS glass before WebGL

**Status:** Superseded by ADR-005 after Phase 1.2 visual review.

The nature environment is a compressed still image animated in restrained layers. The signature
object uses clipped background sampling, backdrop filters, highlights, and small pointer-driven
transforms. This proves motion, refraction, and composition without a 3D runtime or blocking
render loop.

The visual layer is decorative. Content and navigation render first, and unsupported backdrop
filters fall back to a more opaque translucent surface. Reduced-motion mode disables parallax,
entrance motion, and pointer response.

## ADR-003: Design tokens in one stylesheet

**Status:** Accepted for Phase 1.

Color, type, spacing, radii, shadow, and motion values live as custom properties at the top of
`src/styles.css`. Layout and component rules follow in document order, with responsive and
reduced-motion overrides at the end. This is enough organization for the current scope without
prematurely creating a component library.

## ADR-004: No backend or production hosting yet

**Status:** Required by milestone scope.

Phase 1 has no forms, analytics, persistent data, or public deployment. `.env.example` documents
the browser/server secret boundary for later work. Production hosting remains undecided.

## ADR-005: One optional shared WebGL scene for live optical materials

**Status:** Accepted as the approved Phase 1.2 foundation and reused by Phase 2.

The original CSS implementation sampled a disconnected still image inside the hero. That could
not refract independently moving foliage. A small, dependency-free WebGL 1 layer now renders the
landscape plus rooted, bending fern meshes once per frame and samples that same framebuffer for
all optical surfaces. The page content and interactions remain in semantic DOM. No 3D framework
was added. Unsupported/failed rendering restores the CSS material and static scene automatically.

The compositor samples the nature scene, not arbitrary DOM. Native CSS backdrop filters handle
ordinary page content behind controls. See `visual-system.md` for the reuse contract, parameters,
quality tiers, interaction rules, limitations and typography licensing.

## ADR-006: Three explicit typography roles

Michroma Regular 400 is the locally served SIL-OFL display font. The existing Avenir Next body
stack and SFMono-Regular technical stack remain unchanged. Only major headings use Michroma.
The font package is an asset dependency; it adds no JavaScript rendering framework.

## ADR-007: Semantic Phase 2 sections with CSS-native technical diagrams

**Status:** Accepted for the Phase 2 homepage.

The full homepage remains one semantic document. Problems, capabilities, selected-work previews,
process, founder credibility, and the enquiry form are normal HTML. Their schematic visuals use
small CSS and inline-SVG primitives rather than screenshots, additional canvases, or a diagramming
dependency. This keeps all business meaning available without effects and avoids adding another
render loop.

The shared WebGL scene remains unchanged at five registered optical surfaces. New content panels,
drawers, and form controls reuse the Phase 1.2 CSS glass material without registering dozens of
new live-refraction regions. Intersection observers reveal content once and update the restrained
navigation indicator; they do not drive scroll position. The enquiry submit handler performs only
native browser validation and a local prototype status change. It has no network path.

## ADR-008: Vite multi-page HTML for Phase 3 case studies

**Status:** Accepted for Phase 3.

The two standalone case studies use directory-based HTML entry points at clean `/work/.../` paths.
`vite.config.js` declares the homepage and both case-study documents as build inputs. This keeps
unique titles, descriptions, semantic HTML and deep-link refreshes without adding a client router,
framework, CMS or backend.

Both pages share `src/case-study.js`, `src/case-study.css`, the existing design tokens, and the same
optional `src/live-scene.js` renderer. The renderer remains one canvas per document and is not copied
or forked for either case study.

## ADR-009: Extend the multi-page architecture for Phase 4

**Status:** Accepted for Phase 4.

Work, Capabilities, About, and Start a Project use additional directory-based HTML entry points in
the existing Vite multi-page build. No client router or framework was added. Each route remains a
semantic document with its own title and description and can be opened or refreshed directly.

Secondary pages and case studies share `src/site-page.js` for navigation, reveals, quality switches,
and renderer startup. Phase 4 layouts share `src/core-pages.css`. Homepage and dedicated forms share
`src/enquiry-form.js` for safe query preselection and local-only review behaviour. The forms have no
API, storage, email, or submission endpoint.

## ADR-010: Portable Node enquiry endpoint with SMTP transport

**Status:** Accepted for Phase 5.

One small Node HTTP layer now serves `/api/enquiries` and can serve the Vite build in production or
mount Vite middleware during local development. It uses no web application framework, database,
host-specific function API, or third-party form vendor. The handler, schema validation, rate limiter,
and email composition are separate modules so a future host adapter or shared limiter can replace
the process wrapper without rewriting the frontend.

Nodemailer provides provider-neutral SMTP delivery and is imported only by server code. Credentials,
recipient and sender addresses, trusted origins, and proxy trust are runtime environment values.
The email is plain text; its `From` and recipient are fixed configuration, while the independently
validated visitor address is used only for `Reply-To`.

The initial rate limiter stores HMAC-derived source keys in process memory for 15 minutes. This is
appropriate for a single persistent Node process but is not globally reliable across multiple
instances or serverless invocations. Deployment must replace it with shared/durable rate-limit state
if the selected host runs more than one isolated instance.
