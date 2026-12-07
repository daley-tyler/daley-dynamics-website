# Daley Dynamics

I built this site to explain the software and business systems I work on through Daley Dynamics. It covers custom software, automation, analytics, machine learning, enterprise knowledge search, ERP and internal infrastructure. It also lets visitors explore how those systems can fit together and try two demonstrations with fictional data.

The site uses Vite to build separate HTML pages and small JavaScript modules for the systems explorer, forecasting demo, document search and enquiry guide. A Node server serves the site and delivers project enquiries through SMTP using Nodemailer.

## Run locally

Use Node 22.13 or later within Node 22, or Node 24 and newer.

```bash
npm ci
npm run dev
```

The Node server opens at `http://127.0.0.1:5173` by default. The site and demonstrations work immediately. Enquiry delivery requires SMTP configuration from `.env.example`. [Development and deployment](docs/deployment.md) explains how to test the form with a local email sink.

```bash
npm run validate
```

Validation runs ESLint, Prettier, the Node test suite, the Vite build, and HTTP checks against the built site. The HTTP checks follow the internal links and deliver a synthetic enquiry through an isolated SMTP sink.

## Design and implementation

I used the Fieldwork concept to improve the flow of the site. The original logo, fern landscape, Michroma typography and liquid-glass details still define the homepage. The new layouts give the capabilities, demonstrations and enquiry more room. The [editable Figma file](https://www.figma.com/design/QRLtcj6WxcWFpoLuEMCjhW) contains the three initial directions and desktop, tablet and mobile frames for the site.

- [Redesign notes](docs/redesign.md) cover the design decision, architecture, integrations and launch requirements.
- [Validation and screenshots](docs/redesign-validation.md) show the before-and-after comparison and measured results.
- [Asset provenance](docs/asset-provenance.md) records the artwork, font and permissions.
