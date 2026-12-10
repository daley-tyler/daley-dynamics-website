# Phase 5 secure project enquiry backend

Phase 5 converts both approved enquiry forms into one real, email-only submission workflow without
changing the approved visual system or selecting a production host.

## Architecture

`server/index.js` is a small Node HTTP entry. In development it mounts Vite as middleware so
`npm run dev` still runs one process and one origin. With `--production`, it serves the existing
`dist/` output and the same API. The implementation is host-neutral: a later deployment may run the
Node server directly or adapt the isolated handler to the chosen platform.

The browser module `src/enquiry-form.js` is shared by the homepage and `/start-a-project/`. Both
forms submit to `POST /api/enquiries` as `application/json`.

## Request model

The accepted object contains only:

- `name` — required, 2–100 characters, single line
- `company` — required, 2–120 characters, single line
- `email` — required, syntactically valid, at most 254 characters
- `phone` — optional, at most 40 characters, no country-specific format restriction
- `help` — array of at most five unique allowlisted category values
- `problem` — required, 20–4000 characters
- `currentProcess` — optional, at most 3000 characters
- `desiredResult` — optional, at most 3000 characters
- `stage` — required allowlisted project-stage value
- `website` — honeypot; must remain empty
- `formStartedAt` — browser initialization timestamp used as one lightweight spam signal

Unknown fields, malformed JSON, unsupported content types, unknown enums, duplicate categories, and
unsupported control characters are rejected. Scalar fields must be strings, and email addresses
must be single ASCII mailbox values; address lists cannot become `Reply-To`. Meaningful line breaks
remain valid in project text.

## Method, origin, and body boundaries

- Endpoint: `POST /api/enquiries`
- Content type: `application/json`
- Body limit: 16 KiB
- Other methods: `405` with `Allow: POST`
- No wildcard CORS headers are emitted.
- Browser requests must include an `Origin` that exactly matches `ENQUIRY_ALLOWED_ORIGINS`, or the
  request's own origin when no explicit development allowlist exists.
- Forwarded origin/source headers are trusted only when `TRUST_PROXY=true` is deliberately set.

## Spam and abuse controls

- A visually hidden, accessibility-excluded `website` honeypot rejects filled submissions with a
  generic response.
- A submission less than one second after form initialization is rejected as suspicious. The signal
  has no maximum age, so returning to a partially completed form is not penalized.
- The default limiter permits five attempts per derived source over 15 minutes.
- Limiter keys are HMAC-derived with a random process secret; full addresses are not stored or logged.

The limiter is intentionally replaceable. Because its state is process-local, multi-instance or
serverless production hosting will require a shared/durable limiter to enforce a global limit.

## Email transport

Nodemailer sends a plain-text email through configurable SMTP. The fixed configured sender and
recipient prevent user-controlled routing. The validated visitor email is assigned to `Reply-To` so
the recipient can reply normally. Name and company are validated as single-line values before they
are included in the subject. Project text is plain text and is never rendered as HTML. The API
returns success only after SMTP accepts the configured recipient; that confirms relay acceptance,
not final arrival in the inbox.

Required environment values:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE` (`true` or `false`)
- `SMTP_USER` and `SMTP_PASS` together when the relay requires authentication
- `ENQUIRY_TO_EMAIL`
- `ENQUIRY_FROM_EMAIL`

Operational values:

- `ENQUIRY_ALLOWED_ORIGINS`
- `TRUST_PROXY`
- `HOST`
- `PORT`

Missing or invalid mail configuration fails closed with `503`; the visitor is never shown a false
success. `.env.example` contains placeholders only, while `.env` and `.env.*` remain ignored except
for the example file. `TRUST_PROXY=true` is appropriate only when the trusted proxy strips or
replaces client-supplied forwarding headers.

## Responses and accessibility

Responses are structured JSON with `ok`, `code` where relevant, and a safe `message`. Validation
responses may include field-specific messages. The client uses a real submit button, prevents repeat
submissions while a request is active, exposes `aria-busy`, associates server errors with fields,
moves focus to the first server-invalid control, and announces progress, failure, or confirmed
success through a live status region.

JavaScript is intentionally required for the secure JSON workflow. Submit controls start disabled
in HTML and are enabled only after initialization; a `noscript` message explains the requirement, so
the form does not appear to submit while silently doing nothing. Network errors and unavailable mail
leave the form editable and the button enabled for a later retry. The one successful request disables
the button and displays the confirmation.

## Logging and privacy

Normal server logs contain only event type, outcome, and broad failure category. They do not include
names, email addresses, phone numbers, descriptions, form bodies, SMTP details, full source
addresses, cookies, browser fingerprints, or tracking identifiers. Enquiries are held only while
validating and sending the email; no database or local persistence exists.

## Local development and testing

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and replace placeholders when real delivery is required.
3. Run `npm run dev` and open `http://127.0.0.1:5173`; this serves frontend and backend together.
4. Run `npm test` for dependency-injected backend coverage; tests never contact a real SMTP server.
5. Run `npm run validate` for lint, format, backend tests, and the frontend build.
6. Optionally run `npm run build` then `npm run preview` to inspect production-style static serving.

`npm run dev:web` is a frontend-only convenience and does not serve `/api/enquiries`. The local
`scripts/mock-smtp-sink.mjs` fixture accepts and discards test messages when an end-to-end browser
success check is needed. It is not a production mail service.

Without SMTP configuration, the UI deliberately displays the safe delivery-failure state.

## Deployment considerations and known limitations

- The selected host must support a Node HTTP process or provide a small adapter around the isolated
  request handler.
- SMTP egress must be available from the host.
- Set the exact public site origin and review reverse-proxy trust before launch.
- Replace the in-memory limiter for multi-instance/serverless deployment.
- TLS termination, security headers, uptime monitoring, final domain, and legal privacy content
  remain launch concerns.
- CAPTCHA, attachments, database/CRM storage, analytics, and deployment are not part of Phase 5.
