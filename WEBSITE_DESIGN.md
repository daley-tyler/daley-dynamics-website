# Business Website — Design Specification

**Status:** Planning source of truth — v0.2  
**Owner:** Tyler Daley  
**Public brand:** `Daley Dynamics`  
**Brand status:** Approved working brand for the website planning pack.  
**Primary purpose:** Generate business enquiries for custom technical work.

---

## Brand Identity

### Brand name

The website should use the public business name:

> **Daley Dynamics**

This replaces the earlier placeholder brand.

### Brand usage

Use:

- **Daley Dynamics** for the business/site brand
- **Tyler** / **I’m Tyler** in the personal/about copy
- first-person singular voice (`I`) mainly for founder-specific context on the About page

This means the website should feel like:

- a professional technical business centered on client problems, systems, and outcomes
- a real founder-led practice where personal context adds credibility

### Logo

Approved current logo asset:

- `DALEY_DYNAMICS_LOGO.png`

Logo characteristics:

- Premium, technical, modern
- Interlocking double-`D` mark
- Refractive / glass-inspired emblem
- Teal / aqua / green accenting
- Clean geometric wordmark
- Suitable for the moving-nature + precision-glass visual system

### Logo usage guidance

- Use the full logo in key branded contexts such as the homepage hero/nav and metadata/social previews where appropriate.
- The interlocking **DD** emblem can be used as a compact mark / favicon / mobile nav brand.
- On the live site, the logo should sit comfortably inside or adjacent to the floating glass navigation without feeling like a corporate block.
- Preserve the teal/green accent as the main brand accent family across the site.
- Do not redesign or replace the logo during early implementation. It may be refined later, but Codex should treat the current logo as the approved starting asset.

---

## 1. Core Positioning

This is **not** a conventional developer portfolio and **not** a generic IT consultancy template. It should feel like the website of a modern founder-led technical brand: **Daley Dynamics**.

The website should communicate:

> Practical technical systems built around real business problems.

Core capability areas:

1. **Software & Automation**
2. **Data & Analytics**
3. **AI & Knowledge Systems**
4. **Business Servers & Infrastructure**

The technology is evidence of capability, not the product being sold.

### Primary audience

Small-to-medium businesses and managers who know something is inefficient, unreliable, hard to use, or difficult to understand, but may not know which technology would solve it.

Typical visitor problems:

- Repetitive work that should be automated
- Information that is difficult to find
- Operational data that is difficult to turn into useful insight
- Existing software that does not fit the business process
- A need for custom internal software
- A business that has outgrown ad-hoc shared folders or individual computers
- A need for a central server, secure storage, backups, permissions, or internal services
- A desire to use AI with company knowledge without knowing how to build the underlying system

### Positioning principles

- Business problem first; technology second.
- Simple on the surface; technical depth underneath.
- Broad capability is a strength: projects can cross software, data, infrastructure, and AI.
- Daley Dynamics is a business brand, not a personal portfolio. Public copy should normally center
  the client's problem, the system, or Daley Dynamics as the business. First-person singular is
  reserved mainly for founder-specific context such as the About page.
- Do not use plural/team language that falsely implies employees.
- Never make up measurable business outcomes.
- Never expose confidential client information.

---

## 2. Client Confidentiality Rule

Client work is anonymized by default.

Public case studies may show:

- The class of business problem
- Broad scale
- The kind of system built
- High-level architecture
- Selected technologies
- What the system made possible
- Engineering decisions that demonstrate judgment

Public case studies must avoid:

- Client names or logos without explicit permission
- Employee names
- Internal hostnames, usernames, IP addresses, tokens, paths, credentials, or network details
- Confidential screenshots
- Identifiable private data
- Detailed client-specific operating rules that do not help explain capability
- Exact internal architecture where disclosure is unnecessary
- Unmeasured claims such as percentage productivity improvements

**Rule:** Case studies demonstrate the class of problem and Daley Dynamics / Tyler's capability, not the client's internal implementation.

---

## 3. Visual Direction

### Design concept: Precision / Liquid Glass

The site should feel:

- Technical
- Precise
- Premium
- Calm
- Experimental without being gimmicky
- Highly crafted
- Human and approachable

The visual inspiration is clear/refractive liquid glass over a living natural scene.

### Moving nature is a core design element

The background should remain a living natural environment throughout the experience.

Potential characteristics:

- Soft daylight
- Foliage / grass movement
- Gentle wind variation
- Atmospheric depth
- Subtle reflective or wet surfaces if they fit
- Slow parallax between foreground and background layers
- Calm zones behind important text
- Richer movement behind glass where refraction is most visible

The nature background must feel like an **environment**, not a stock-video wallpaper.

### Visual journey

The homepage follows:

> **Natural → Structured → Technical → Natural**

This is a gradual change, not a light/dark mode switch.

- **Hero:** almost entirely natural and open
- **Problems:** nature plus early structure
- **Capabilities:** nature plus connected technical systems
- **Selected Work:** maximum technical density while nature remains visible
- **How I Work:** technical complexity resolves into a simple path
- **About:** mostly natural again
- **Project Enquiry:** calm, open, natural environment

Do **not** turn deeper sections into a generic black “hacker” interface.

### Glass hierarchy

#### Level 1 — Navigation glass

- Highly transparent
- Clear refraction
- Thin highlights
- Compact and readable

#### Level 2 — Content glass

- More frosted for readability
- Used for text, project summaries, form elements, drawers, and selected content

#### Level 3 — Showcase / transforming glass

- Strongest refraction
- Organic / liquid quality
- Reserved for hero and major state transitions
- May morph between states

### Typography

Current preferred direction:

- Clean modern sans for primary text
- Restrained monospace for technical labels only
- Geist / Geist Mono is the working reference, not a hard dependency until implementation

Do not use:

- fake terminal styling as the site identity
- progress bars for technical skills
- walls of technology logos
- excessive all-caps body copy

### Accent

Working accent direction:

- Fresh green / teal
- White / silver glass highlights
- Neutral graphite only where contrast is needed

Avoid the common “purple/blue AI startup” look.

---

## 4. Motion & Interaction Rules

### Core rule

> Motion should communicate physical depth, transformation, or state change. Nothing moves simply because it can.

Allowed:

- Subtle cursor-reactive glass highlights
- Small refraction shifts
- Maximum ~1–2° panel tilt where appropriate
- Slow environment motion
- Shared-element project transitions
- Data / document transformations tied to the story
- One-time number transitions if used sparingly
- Glass morphing for major transitions only

Avoid:

- Constant floating cards
- Large hover scaling
- bouncing content
- excessive parallax
- scroll hijacking
- fake loading screens
- custom cursors that reduce usability
- cinematic intros that delay content

### Opening sequence

Target feel: ~1 second, with content immediately usable.

1. Natural environment already visible
2. Local distortion begins
3. Distortion resolves into hero glass object
4. Navigation and headline resolve
5. Supporting copy and actions appear
6. Interactive state becomes active

This is a page entrance, **not** a loading gate.

### Accessibility

Respect `prefers-reduced-motion`.

Reduced-motion mode must preserve the visual identity using:

- Static or lightly frosted glass
- Simple fades / immediate state changes
- No major parallax or morphing
- No essential information hidden behind animation

---

## 5. Responsive Web Rule

This is a **responsive website, not a mobile app**.

There is:

- No separate iOS/Android app
- No install flow
- No mobile-app imitation requirement

Phone and tablet users must still get:

- All content
- All primary actions
- A clean enquiry form
- Readable case studies
- Accessible navigation
- Simplified versions of visual effects

No important information may require hover.

### Device scaling concept

**Full**

- Desktop/laptop
- Richest refraction and cursor response
- Full environmental depth

**Standard**

- Normal laptops/tablets
- Reduced effect density
- Same content and transitions where practical

**Lightweight**

- Mobile / lower-power / reduced-motion
- Simplified nature scene
- Minimal parallax
- Lightweight glass
- Fewer simultaneous animations

The site should adapt automatically.

---

## 6. Information Architecture

### Primary navigation

- Daley Dynamics wordmark or DD monogram (returns Home)
- Work
- Capabilities
- About
- Start a Project

No visible “Home” link is necessary.

### Main destinations

1. **Home**
2. **Work**
3. **Individual Case Studies**
4. **Capabilities**
5. **About**
6. **Start a Project / Project Enquiry**

A separate `Lab` page is deferred from V1.

### Phase 4 route implementation

The public front end now uses clean Vite multi-page routes for `/work/`, `/capabilities/`, `/about/`,
and `/start-a-project/` in addition to the homepage and individual case studies. Global navigation
uses these destinations consistently. The homepage retains its quick enquiry, while the dedicated
project page provides the more intentional form experience. Phase 5 connects both forms to the same
portable server-side enquiry endpoint and environment-configured SMTP transport.

---

## 7. Homepage Specification

### 3A — Hero

Primary headline:

> **Systems built around your business.**

Working support copy:

> Custom software, automation, data systems, infrastructure and AI built around how your business actually works.

Primary CTA:

> **Explore my work ↓**

Secondary CTA:

> **Tell me what you need →**

Working capability line:

`SOFTWARE / AUTOMATION / DATA / AI / INFRASTRUCTURE`

#### Composition

Desktop:

- Asymmetric layout
- Text on left
- Signature liquid-glass object on right
- Living natural background
- Floating glass navigation pill

Mobile:

- Text first
- Glass object below
- Compact glass navigation
- Same identity with simplified effects

#### Signature glass object

An irregular clear glass form, somewhere between optical glass, polished stone, lens, and suspended liquid.

Subtle layers beneath/within it may reveal concepts such as:

`DATA`
`SOFTWARE`
`SYSTEMS`
`AI`
`AUTOMATION`

These are not navigation buttons. They are part of the visual depth.

---

### 3B — Problems I Solve

Purpose: move from “this looks impressive” to “this person could help with something we deal with.”

Working section concept:

> **Most business problems don’t start as technology problems.**

Problems:

1. **Repetitive manual work**  
   Transformation: `MANUAL → AUTOMATED`

2. **Information that is difficult to find**  
   Transformation: `SCATTERED → SEARCHABLE`

3. **Data that is not producing useful insight**  
   Transformation: `RAW → USEFUL`

4. **Software that does not fit the process**  
   Transformation: `GENERIC → PURPOSE-BUILT`

5. **Internal systems that have become messy or disconnected**  
   Transformation: `DISCONNECTED → STRUCTURED`

The fifth problem should explicitly include businesses that have outgrown ad-hoc shared folders / individual computers and may need a central business server.

Do not present these as five generic cards. Use a scrolling transformation narrative.

---

### 3C — Capabilities

Four primary capabilities:

#### Software & Automation

Custom internal software, workflow automation, repetitive-process replacement, integrations, and purpose-built business tools.

#### Data & Analytics

Data cleaning, validation, reporting, analysis, repeatable workflows, dashboards where useful, and operational decision support.

#### AI & Knowledge Systems

Document processing, searchable company knowledge, retrieval systems, AI-assisted internal tools, and knowledge workflows.

#### Business Servers & Infrastructure

Design, build, configure, and deploy business servers and internal infrastructure, including:

- Central file servers
- Shared storage
- User / department access
- Permissions
- Backups / recovery
- Internal application hosting
- Monitoring
- Remote access where appropriate
- Storage expansion planning
- UPS / power-loss protection
- Linux server deployment

### Capabilities visual rule

Do not show four independent service cards.

Show them as an interconnected system to communicate:

> Most real business projects use more than one of these.

Working closing copy:

> **The solution doesn’t have to fit into one category.**

> I use the combination of software, data, infrastructure and AI that makes sense for the problem.

---

### 3D — Selected Work

Launch with two flagship anonymized client projects.

#### Project 01

**Business Server & Internal Knowledge System**

Public story:

- A business needed a reliable central home for company files, controlled staff access, backups/internal services, and a better way to find knowledge across a growing document library.
- Tyler designed and built the server/infrastructure foundation and then added automated document processing and secure internal knowledge search.
- Public presentation should show broad capability, not a blueprint of the client environment.

Potential proof labels:

- BUSINESS SERVER
- CENTRALIZED STORAGE
- ROLE-BASED ACCESS
- AUTOMATED DOCUMENT PROCESSING
- SEARCHABLE INTERNAL KNOWLEDGE

Working transformations:

- `DISCONNECTED → CENTRALIZED`
- `STATIC FILE STORE → LIVING KNOWLEDGE SYSTEM`
- `FILES → INFRASTRUCTURE → KNOWLEDGE`

#### Project 02

**Operational Analytics & Automation Platform**

This case study is intentionally broad.

Public story:

- A business had large operational datasets that were difficult to turn into consistent, trustworthy information.
- Tyler built a reusable software workflow that validates and structures the data, performs repeatable analysis, and generates business-ready outputs.
- The result was a repeatable decision-support workflow rather than a one-off spreadsheet process.

Potential proof labels:

- LARGE OPERATIONAL DATASETS
- AUTOMATED VALIDATION
- REPEATABLE ANALYSIS
- CUSTOM SOFTWARE
- BUSINESS-READY REPORTING

Working transformations:

- `RAW → DECISION-READY`
- `DATA → EVIDENCE → DECISIONS`

Do not publish unnecessary warehouse-specific rules, client thresholds, detailed product logic, client metrics, or operational assumptions.

#### Selected Work presentation

- Large story-driven sections, not small project cards
- Each project uses:
  1. Problem
  2. Build
  3. Result
  4. Optional Technical Depth
- Small label: `ANONYMIZED CLIENT PROJECT`
- Custom diagrams and recreated visuals; no confidential screenshots
- Optional deeper case-study page via `Explore...`

---

### 3E — How I Work

Primary message:

> **Understand the business first. Build the technology second.**

Five stages:

1. **Understand**  
   Understand the process, problem, constraints, and successful outcome.

2. **Design**  
   Work out the simplest system that solves the problem properly.

3. **Build**  
   Build around how the business actually operates.

4. **Validate**  
   Test against real workflows, data, edge cases, access rules, and expected behavior.

5. **Deploy & Improve**  
   Put the result into a usable form, document what matters, and leave room for the system to grow.

Visual treatment:

- One continuous path, not five cards
- Loose / irregular at the start
- Increasingly structured as it progresses

Working scope copy:

> Projects can range from fixing or automating one troublesome process to designing a larger internal system from the ground up.

---

### 3F — About / Credibility

Purpose: answer “Why should I trust this person with something important?”

Working headline:

> **I build around the problem, not the tool.**

Working intro:

> I’m Tyler. I design and build technical systems for businesses.

Key credibility themes:

- Hands-on: Tyler builds/configures the systems, not just advises
- Cross-disciplinary: software, data, AI, and infrastructure
- Practical: business outcome before technology
- Validation-minded: testing and evidence matter
- Formal education/background supports, rather than replaces, real project evidence

### Education

Compact public treatment:

**BACKGROUND**

Bachelor of Science in Computer Science

Minor in Statistical Methods

Degree completed in the United States

Do not add a university name, graduation year, honors, GPA, location or certification without later
approval.

### Technical toolkit

Optional expandable drawer, grouped rather than self-scored:

**Software**
Python, custom applications, APIs, automation

**Data**
Excel workflows, validation, analysis, reporting

**AI / Knowledge**
Document processing, embeddings/retrieval, AI integrations

**Infrastructure**
Linux, servers, storage, permissions, backups, networking

Working positioning line:

> **I’m most useful when the problem crosses boundaries.**

---

### 3G — Project Enquiry

Primary heading:

> **Tell me what you’re trying to solve.**

Working support:

> You don’t need to know what technology you need. Tell me what’s not working, what you want to improve, or what you’re trying to build.

Fields:

#### Contact

- Name
- Company / Organisation
- Email
- Phone (optional)

#### Type of help

Multi/select options:

- Software / Internal Tool
- Automation
- Data / Reporting / Analytics
- AI / Knowledge System
- Server / Storage / Infrastructure
- Existing System Improvement
- Not Sure Yet

#### Context

- What are you trying to solve or improve?
- How does it work today? (optional)
- What would a good result look like? (optional)

#### Stage

- Just exploring
- I know what needs improving
- We already have a system that needs work
- Ready to start

#### Budget

Optional budget field is **deferred** until business/pricing strategy is clearer.

#### Attachments

Useful, but implementation timing is deferred to V1 or V1.1 because it increases security, storage, and privacy requirements.

Primary action:

> **Send project enquiry →**

Submission must use a secure server-side path. Do not expose mail credentials in client-side code.

Minimum backend requirements:

- Server-side validation
- Rate limiting
- Spam / bot protection
- Safe error handling
- Privacy disclosure
- Minimal logging
- Secure email delivery
- Secure attachment handling if attachments are enabled

V1 destination may simply be:
`Website → server-side handler → email notification`

---

### 3H — Homepage Flow

Visitor journey:

1. **Hero:** Who is this and what does he do?
2. **Problems:** We deal with something like that.
3. **Capabilities:** He can build several kinds of systems.
4. **Selected Work:** He has actually done this work.
5. **How I Work:** He is methodical.
6. **About:** There is a credible person behind it.
7. **Enquiry:** I can explain our problem to him.

### Transition philosophy

Sections should visually flow into one another.

Examples:

- Hero glass layers become scattered problem elements
- Solved problem elements feed into the capability system
- Capability system becomes Project 01 architecture
- Project 01 document/network elements become Project 02 data flows
- Project complexity resolves into the five-step work process
- Technical overlays fade for About
- Environment opens into the enquiry form

Avoid visible “template section → gap → new template section” rhythm.

---

## 8. Full Case Study Template

Each deeper case study should follow:

1. Overview
2. Business problem
3. What was built
4. How it works at a high level
5. Important engineering decisions / constraints
6. Broad result / what became possible
7. Optional technical detail
8. Relevant enquiry CTA

Public-facing case studies should remain intentionally less specific than internal project documentation.

---

## 9. Performance Principles

> Visual sophistication cannot come at the cost of perceived performance.

Requirements:

- Readable primary content appears immediately
- Fancy effect initialization must not block headline/navigation
- Avoid huge mandatory hero video files if a lighter implementation can deliver the design
- Lazy-load heavy project media
- Simplify effects for lower-power devices
- Target smooth interactions on typical modern laptops
- Prefer graceful degradation over fragile spectacle
- Test real mobile browsers

The final technical implementation (CSS / Canvas / WebGL / Three.js / layered media / shaders) is **not yet locked**. Prototype first and select based on visual quality, accessibility, and performance.

---

## 10. Deliberately Deferred Decisions

Do not invent these during implementation without review:

- Final logo refinements / favicon exports
- Final domain
- Final business email
- University name, graduation year and any additional credential detail
- Final production technology stack
- Exact nature-scene implementation
- Exact glass/refraction implementation
- Exact budget ranges
- V1 attachment support
- Analytics provider
- Hosting provider
- CRM integration
- Separate Lab page
- Additional case studies

---

## 11. Explicit Anti-Patterns

Do not turn the site into:

- a generic corporate consulting template
- a “developer portfolio” full of language logos
- a black hacker/terminal theme
- a card wall
- a fake AI startup
- a scroll-hijacked cinematic demo
- a mobile app imitation
- an over-animated page where readability suffers

Do not:

- fabricate client results
- expose confidential client data
- use lorem ipsum in review-ready sections when supplied copy exists
- use “we” to imply a team that does not exist
- add major pages/features outside this specification without review
