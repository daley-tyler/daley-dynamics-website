# Daley Dynamics 2.0

## Design

I explored three directions in Figma before changing the site. Fieldwork put a glass structure in a dark, natural environment. Survey used a warm editorial grid with a lighter feel. Signal used an instrument panel and a cooler technical palette. Fieldwork made the project enquiry easiest to spot, and Signal’s diagrams informed the systems explorer. I kept the original Daley Dynamics logo, light forest palette and Michroma typography while applying the layout and interaction ideas from Figma. The generated glass arch appears on the Work page.

I kept the existing routes and changed the role of the Work pages. The older public release had case study placeholders. The two demonstrations now let visitors adjust an inventory forecast and trace keyword search results back to fictional documents. The examples are labeled and contain no employer, client or operational data.

The [Figma file](https://www.figma.com/design/QRLtcj6WxcWFpoLuEMCjhW) includes desktop, tablet and mobile screens for the nine page types. Editable Auto Layout frames, color and control variables, and reusable components cover the core visual patterns. The design-to-code handoff informed the hero, page introductions, button geometry and visual tokens. The revised frames use the original logo and display typography. The Figma homepage still shows the concept artwork because the Starter plan reached its editing limit before the final forest image swap. The live site uses a dedicated crop for mobile, native form controls and responsive layouts. The design file shows representative states for the interactive sections.

## Architecture

I retained Vite’s multi-page build. Each page has a unique URL, metadata and semantic HTML. The Vite HTML transform supplies navigation, footer and deployment metadata. It keeps documents readable without JavaScript and avoids duplicating the shell across nine pages.

Each interactive section has its own module. The desktop systems explorer supports arrow keys, Home and End, while a stack of native disclosures works on narrow screens and without JavaScript. Forecasting uses a deliberately inspectable moving average and shows the underlying values in a table. Search ranks sample passages by word matches and cites the source. The project guide maps common problems to written suggestions and preselects an enquiry topic without clearing the form. It can read those suggestions aloud on devices that expose a local English voice.

The homepage retains the original forest scene, floating glass navigation and a lens that links to capabilities. The active design uses responsive versions of the original photo, with a magnified crop of the same forest inside the lens. Layered highlights and beveled edges suggest refraction without running a shader or recalculating a blur on each frame. The effect has a static fallback and keeps the original navigation links available without WebGL or animation. The historical shader and assets remain in the repository.

The existing enquiry API, validation, rate limiter and SMTP transport remain in the Node runtime. The form still supports project stage, contact phone and areas of interest as optional details. The server accepts the previous optional current-process and desired-result fields for existing API callers. Changes at the HTTP layer add security headers, slash redirects and an accessible 404 response. Canonicals, absolute social URLs and the sitemap require the confirmed `SITE_URL`.

## Plugins and services

**Figma.** I used the connector to create the file, explore three directions, build responsive screens and components, inspect screenshots and read design context.

**Higgsfield.** The connector quoted the hero still at 0.75 credits. The generation request was denied because the default model requires Basic or higher. The selected still was generated once with the built-in ImageGen tool. The project uses the generated still on the Work page and its social previews. The homepage uses the original forest asset. No paid trial or video generation was initiated.

**ElevenLabs.** The connector found no existing Daley Dynamics agent. The current project guide runs in the browser and uses only the public capability copy. Its optional read-aloud uses a local voice and never requests microphone access. See [the private agent design](assistant-preview.md) for the ElevenLabs integration and approval requirements.

**Vercel.** I checked the CLI and prepared a temporary static preview from the built site with noindex and enquiries disabled. Vercel rejected the temporary deployment and required account sign-in. The tested preview runs through the local Node server. [Deployment notes](deployment.md) explain the persistent Node and Vercel options.

**GitHub.** I checked repository access, open pull requests and branch history through the connector. The draft is based on GitHub’s published `main` so it includes the current lockfile, CI and HTTP checks. The older desktop checkout has a different history.

## Launch requirements

Confirm the production domain and approved public content, choose a Node host and SMTP provider, configure TLS and exact origin allowlisting, and verify delivery to the intended inbox. Review the privacy text against the selected providers and the actual enquiry retention process. The preview and local tests use fictional material. Hosting and mail costs depend on the services selected. No hosting subscription or voice agent was provisioned for this change.
