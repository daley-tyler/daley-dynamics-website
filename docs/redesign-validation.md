# Redesign validation

I measured the GitHub release at `4211ef1` before changing it, then tested the redesigned production build served by Node. Screenshots come from Chromium at 1440 × 960 and 390 × 844.

## Before and after

| View             | Original GitHub release                            | Revised site                                                                                                                                                             |
| ---------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Desktop homepage | [Before](screenshots/fieldwork/before-desktop.jpg) | [After](screenshots/fieldwork/home-desktop.jpg) · [Full page](screenshots/fieldwork/home-desktop-full.jpg)                                                               |
| Mobile homepage  | [Before](screenshots/fieldwork/before-mobile.jpg)  | [After](screenshots/fieldwork/home-mobile.jpg) · [Full page](screenshots/fieldwork/home-mobile-full.jpg)                                                                 |
| Enquiry          |                                                    | [Desktop](screenshots/fieldwork/start-a-project-desktop.jpg) · [Mobile](screenshots/fieldwork/start-a-project-mobile.jpg)                                                |
| Demonstrations   |                                                    | [Forecasting](screenshots/fieldwork/work-operational-analytics-desktop.jpg) · [Knowledge search](screenshots/fieldwork/work-business-server-knowledge-system-mobile.jpg) |

The homepage keeps the original headline, logo, fern landscape and Michroma type. The floating navigation, project links and glass lens remain the main features of the first screen. The lens magnifies part of the same forest image. On a phone it sits below the introduction, where its capability links remain easy to reach. The Figma layouts informed the rest of the page, including the systems explorer and the two working demonstrations.

The Figma frames use the original logo, palette and glass lens. The homepage frames still contain the earlier concept artwork because the Figma Starter plan reached its editing limit before the forest background could be replaced. The screenshots above show the implemented design. [Desktop Figma hero](https://www.figma.com/design/QRLtcj6WxcWFpoLuEMCjhW?node-id=2-25) · [Mobile Figma hero](https://www.figma.com/design/QRLtcj6WxcWFpoLuEMCjhW?node-id=2-160)

## Automated checks

- Original release passed 23 Node tests and six HTTP checks.
- The revised site passed 26 Node tests and six HTTP checks. The HTTP suite covers navigation, assets, caching, response headers, redirects, the 404 page, input validation and delivery to a local SMTP sink.
- I exercised keyboard navigation, responsive focus, the mobile menu, the no-JavaScript systems fallback, forecast controls, document search, topic preselection and a real browser submission to the test SMTP sink. The eight public routes had no horizontal overflow at 320, 390, 650, 651, 820 and 1440 CSS pixels.
- axe-core 4.14.1 reported zero violations for the WCAG 2.0, 2.1 and 2.2 A/AA rules selected across nine routes at both viewport sizes. There were no unexpected browser errors or failed requests in those renders. This is automated coverage. Screen readers, real-device Safari and the operating system’s speech output still need manual checks.
- The original lockfile had four development dependency advisories. Updating ESLint and patching the transitive dependencies brought `npm audit` to zero reported vulnerabilities.

## Lighthouse

Lighthouse 13.7.0 ran against localhost on Chrome using simulated throttling. Mobile used the default mobile configuration. Desktop used a 1440 × 960 emulated screen and the same simulated network and CPU settings for both versions. The redesign used a loopback-only build with `SITE_URL=https://daley.example` to measure launch metadata and SEO. Preview builds intentionally use noindex. These are lab results.

| Route           | Device  | Performance before → after | Redesign accessibility | Redesign best practices | Redesign SEO |
| --------------- | ------- | -------------------------: | ---------------------: | ----------------------: | -----------: |
| Home            | Desktop |                    75 → 90 |                    100 |                     100 |          100 |
| Home            | Mobile  |                   74 → 100 |                    100 |                     100 |          100 |
| Capabilities    | Desktop |                    75 → 98 |                    100 |                     100 |          100 |
| Capabilities    | Mobile  |                  100 → 100 |                    100 |                     100 |          100 |
| Work            | Desktop |                    75 → 94 |                    100 |                     100 |          100 |
| Work            | Mobile  |                  100 → 100 |                    100 |                     100 |          100 |
| Start a project | Desktop |                    75 → 97 |                    100 |                     100 |          100 |
| Start a project | Mobile  |                  100 → 100 |                    100 |                     100 |          100 |

Homepage largest contentful paint fell from 4.35 s to 1.80 s on desktop and from 4.28 s to 1.73 s on mobile in these runs. A separate cold browser navigation transferred 166 KiB on desktop and 161 KiB on mobile, including the document and favicon. The baseline homepage load was about 1,356 KiB. The browser downloaded one forest crop at each viewport size and reused it for the glass lens.
