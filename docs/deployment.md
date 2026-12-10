# Development and deployment

## Local email checks

`npm run build && npm run check:site` exercises the actual Node endpoint and Nodemailer against a temporary local SMTP sink. The sink discards messages. The fixture uses `.invalid` addresses and no production credentials.

For manual form testing, run the sink in a separate terminal:

```bash
node scripts/mock-smtp-sink.mjs
```

Create an ignored `.env.local` with synthetic settings:

```dotenv
SMTP_HOST=127.0.0.1
SMTP_PORT=2525
SMTP_SECURE=false
ENQUIRY_TO_EMAIL=enquiries@example.invalid
ENQUIRY_FROM_EMAIL=website@example.invalid
ENQUIRY_ALLOWED_ORIGINS=http://127.0.0.1:5173
TRUST_PROXY=false
HOST=127.0.0.1
PORT=5173
```

Leave SMTP user and password unset for this sink. Run `npm run dev`, then submit synthetic details. The sink must remain bound to loopback and must never be used as a public email service.

## Production runtime

The site needs a Node-capable host to serve both `dist/` and `POST /api/enquiries` on the same origin. The chosen host is Render; [Render](#render) has the launch steps. The domain still needs to be chosen.

1. Install a supported Node version and run `npm ci`. Set `SITE_URL` to the confirmed HTTPS origin in the build environment, then run `npm run build`.
2. Retain `server/`, `src/site-config.js`, `package.json`, the lockfile, `dist/` and runtime dependencies. Install runtime dependencies with `npm ci --omit=dev` after building with development dependencies.
3. Inject `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, both enquiry mailbox variables, and SMTP authentication when required. Use the host's secret storage. `npm start` does not load `.env.local`.
4. Set `ENQUIRY_ALLOWED_ORIGINS` to the exact HTTPS origin, plus any explicitly approved additional origin. Set `HOST` and `PORT` as required by the host and run `npm start`.
5. Set the same `SITE_URL` at runtime. Provide HTTPS through the host or reverse proxy. Set `TRUST_PROXY=true` only when that proxy replaces client-supplied forwarding headers and direct access to the Node listener is restricted. With `SITE_URL` set, the server sends `Strict-Transport-Security: max-age=31536000`. With `TRUST_PROXY=true` as well, it redirects requests the proxy reports as plain HTTP (`X-Forwarded-Proto: http`) to the same path on `SITE_URL`.

The server returns HTML with `no-cache`. Fingerprinted JS, CSS and WOFF2 bundles receive immutable caching. Public files with stable names must revalidate. Unknown routes return 404. Known directory paths redirect to the trailing-slash URL and carry forward the query string.

The limiter is in memory and resets on restart. Multiple instances need shared limiting or an upstream control. There is no enquiry database or delivery retry queue. A browser timeout can occur after SMTP accepted a message, so retrying may duplicate an enquiry. Configure mail authentication and delivery monitoring with the chosen provider, then test actual inbox delivery separately.

Before a business launch, review enquiry privacy text and retention, permitted public content, final domain, operational monitoring and proxy settings. Local and hosted validation do not establish production readiness or professional disclosure permission.

## GitHub Pages

[GitHub Pages is static hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), so it cannot run this Node/SMTP endpoint. A static preview would require an explicit form strategy. The current root-relative links and asset URLs also assume deployment at `/`. A project site under `/daley-dynamics-website/` would require path changes beyond [Vite's base setting](https://vite.dev/guide/static-deploy.html#github-pages). A Node host is the closer fit for the existing implementation. Publishing source and launching the business website are separate decisions.

## Search indexing and previews

Leave `SITE_URL` unset when building and running a preview. The HTML and Node server then supply noindex directives, with no canonical or sitemap. The generated robots file permits crawling so indexing services can read the noindex directive. Use host-level access protection when a preview must remain private.

Set `SITE_URL` at both stages of a production deployment. Vite uses it to build canonical links, absolute Open Graph URLs and `/sitemap.xml`. The Node server uses it to allow indexing. Before adding the domain to a search console, check the headers, sitemap and canonical URLs on the actual host.

## Render

`render.yaml` is a [Render Blueprint](https://render.com/docs/blueprint-spec) for one Node web service in Singapore on the Starter plan. Render's [free web services block outbound SMTP](https://render.com/changelog/free-web-services-will-no-longer-allow-outbound-traffic-to-smtp-ports) on ports 465 and 587, so the enquiry form needs a paid instance. Port 25 is blocked on every plan. The region cannot be changed after creation.

1. Push the repository to GitHub, with the branch to deploy as its default branch (or set `branch:` in `render.yaml`).
2. In the Render Dashboard choose **New > Blueprint**, connect the repository and apply `render.yaml`.
3. Render prompts once for each `sync: false` value. For a first launch on Render's own address, use `https://tyler-daley-website.onrender.com` (or the address Render assigns) for both `SITE_URL` and `ENQUIRY_ALLOWED_ORIGINS`. Enter the SMTP settings and both mailbox addresses from the mail provider. Render ignores `sync: false` values on later Blueprint syncs, so change them in the service's **Environment** page afterwards.
4. After the first deploy, open the site, check the headers include `Strict-Transport-Security` and no `X-Robots-Tag: noindex`, and send a test enquiry to confirm it reaches the inbox.
5. To add a custom domain, add it under the service's **Custom Domains**, follow Render's DNS instructions, then change `SITE_URL` and `ENQUIRY_ALLOWED_ORIGINS` to the new HTTPS origin and redeploy so the canonical links and sitemap use it.

Pushes to the deployed branch redeploy automatically. The enquiry rate limiter runs in memory, so keep the service to one instance. It keys on the first `X-Forwarded-For` address when `TRUST_PROXY=true`; check how Render's proxy fills that header after the first deploy, since a client-supplied value there would let someone sidestep the limit.

## Vercel

A static design review can use the Vite output with `SITE_URL` unset and `VITE_STATIC_SHOWCASE=1` at build time. This keeps the guide and demos available and disables enquiry submission. Keep the preview out of search indexes and deploy from a dedicated preview project or a protected preview environment.

For end-to-end delivery, the simplest setup is a persistent Node process that serves both the built pages and `POST /api/enquiries`. A Vercel Functions move would need an adapter for the existing handler, a shared rate limiter, configured proxy/origin behavior and host secrets. Vercel blocks outgoing SMTP on port 25. Use SMTP submission on an allowed port and await delivery, or use a mail provider's HTTPS API. Test the deployed handler with a synthetic mailbox and retry/failure scenarios before accepting real enquiries. [Vercel SMTP guidance](https://vercel.com/kb/guide/serverless-functions-and-smtp)
