# Phase 5.1 page-transition polish

The seven public routes remain separate Vite HTML documents. Phase 5 enquiry handling is unchanged.

## Diagnosis

Before this pass, development pages discovered their shared and route-specific CSS through module
imports at the end of the document. Their heads had no inline page background, so a new document
could show the browser's default white or incomplete geometry before the modules injected CSS. The
body also used `#dfeade`, slightly different from the established environment color `#dce9df`.
This pre-fix sequence is established from the original loading order; no pre-fix filmstrip was
captured. The static scene was not removed _before_ the first WebGL draw: it disappeared in the
same style change that exposed the already-drawn canvas, creating an abrupt swap.

The existing nature photograph was preloaded, but the live renderer switched its canvas to full
opacity and hid the static wash/foliage in one step after drawing its first frame. That could make
the nature scene appear to restart. Michroma used `font-display: swap` without an early preload,
leaving a short opportunity for a fallback-to-display heading shift on a cold page.

## Changes

- Every HTML head now sets the existing `#dce9df` base and nature photograph before external CSS or
  JavaScript. The existing `theme-color` already matched this environment.
- Shared stylesheets load directly in the head, followed by route-specific styles. Vite still emits
  the same shared CSS assets for the production build; this also makes development CSS render
  blocking instead of waiting for a bottom-of-page module.
- The locally hosted 18 KB Michroma display font is preloaded once per document and reused from
  cache. Body and technical fonts remain unchanged. `font-display: swap` remains as the fallback.
- The static nature scene stays underneath while the first valid WebGL frame fades in over 180 ms.
  The fallback layers are hidden only after that handoff. Renderer failure still restores them.
- Ordinary same-origin document links receive a 160 ms opacity exit and a 150 ms entrance.
  Modified/middle clicks, new-tab links, downloads, external destinations, mail/tel links,
  same-document fragments, and forms use normal browser behavior. Reduced-motion navigation has no
  exit delay or entrance motion.
- `pagehide` clears any exit state before history preservation, and `pageshow` marks a persisted
  restoration so it does not replay the entrance.

## Validation

All requested route pairs were followed in the browser. The built site was also checked for phone
navigation, resizing at 320/390/768/1366 px, rapid repeated navigation, deep links, hard refresh,
repeated Back/Forward including returns from a case study and Start a Project, keyboard activation,
Command-click and middle-click new tabs, same-page anchors, reduced motion, renderer fallback,
heading geometry before/after renderer startup, and console errors. The Work page restored its
scroll position on Back; no stale exit state or extra canvas was observed. The representative
heading kept identical geometry across static and live scene states. Each settled document had at
most one canvas, and the nature background remained visible before canvas startup. The built font
preload and CSS refer to the same hashed WOFF2 URL; the local server returns `font/woff2`, and the
browser reported no preload warning. Resource-level duplicate-transfer timing was not available.

The in-app browser did not report a persisted bfcache restore, so the `pageshow` persisted branch
could not be observed directly there. Network throttling was not available in that browser; the
critical inline environment and head styles were inspected in both development and built output.
No new dependency, page router, loading screen, or content swap was added.
