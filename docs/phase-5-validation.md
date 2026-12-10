# Phase 5 validation

This record covers the secure project enquiry backend, both public forms, and regressions across the
approved seven-route website.

## Automated coverage

`npm test` uses Node's built-in test runner and dependency-injected mail senders. It covers:

- minimal and full valid enquiries, including multiple help categories;
- required name, company, valid email, meaningful project description, length bounds, allowlisted
  categories and allowlisted project stages;
- unknown fields, malformed JSON, and the 16 KiB request limit;
- honeypot and minimum-time rejection;
- process-local rate limiting and `Retry-After`;
- method, media-type, and origin rejection;
- successful transport invocation and safe failure when transport throws;
- plain-text mail composition, fixed configured headers, `Reply-To`, and header-injection rejection;
- failure-closed behavior when SMTP configuration is absent.

The 23 passing tests also reject malformed scalar values, email address lists, and a misleading
`application/json-bad` media type.

## Browser coverage

The homepage and `/start-a-project/` forms were submitted through the real Node endpoint against a
local SMTP sink that accepted and discarded test messages. Each form showed a disabled button and
submitting status while the sink delayed its acceptance; each showed success only afterward. The
sink recorded exactly one accepted message per form. A separate server with empty SMTP settings
returned a calm, non-success state, and stopping that server after page load produced a recoverable
connection-failure state. Keyboard Enter submission reached server validation; the name control was
marked invalid, linked to its error, and focused. Category preselection remained visible and editable.
The ordinary path left the honeypot empty, while automated tests exercised filled honeypot and
too-fast submissions.

Success, failure, and field-error layouts were checked at 320, 390, 768, and 1366 CSS pixels: no
horizontal overflow or clipped status/error text, and the invalid field retained a visible focus
outline. JavaScript-disabled submission is intentionally unavailable; the initial disabled button
and `noscript` notice prevent a misleading apparent send.

All seven routes were regression checked for response, horizontal overflow, one primary heading,
navigation and console warnings/errors. The Work case-study link, deep refresh, browser back/forward,
capability/category link, mobile menu, reduced-motion switch and renderer fallback worked.

## Commands

- `npm run format`
- `npm run lint`
- `npm test`
- `npm run build`
- `npm run validate`
- `npm audit --omit=dev`
- `git diff --check`

Exact final results are recorded in the Phase 5 implementation handoff. Phase 5 remains uncommitted
for review. No deployment, database, attachments, CAPTCHA, analytics, or Phase 6 work was performed.
