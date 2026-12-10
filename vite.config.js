import { resolve } from 'node:path';
import process from 'node:process';

import { defineConfig } from 'vite';
import { enquiryMarkup } from './src/enquiry-markup.js';
import { pages, productionOrigin, publicPaths } from './src/site-config.js';
import { workPreviews } from './src/work-previews.js';
import { siteLogo } from './src/site-logo.js';
import { siteFooter, siteHeader } from './src/site-shell.js';

export default defineConfig(({ command }) => {
  const origin = command === 'build' ? productionOrigin(process.env.SITE_URL) : '';
  return {
    plugins: [
      {
        name: 'daley-site-html',
        transformIndexHtml: {
          order: 'pre',
          handler(html, context) {
            const path = context.path.replace(/index\.html$/, '');
            const canonical = origin && publicPaths.includes(path) ? origin + path : '';
            const socialImage = '/assets/social-card.jpg';
            const metadata = canonical
              ? [
                  `<link rel="canonical" href="${canonical}" />`,
                  `<meta property="og:url" content="${canonical}" />`,
                  `<meta property="og:image" content="${origin}${socialImage}" />`,
                ]
              : [
                  '<meta name="robots" content="noindex" />',
                  `<meta property="og:image" content="${socialImage}" />`,
                ];
            if (path === '/') {
              const schema = {
                '@context': 'https://schema.org',
                '@type': 'Person',
                name: 'Tyler Daley',
                ...(canonical && { url: canonical }),
                jobTitle: 'Software developer',
              };
              metadata.push(
                `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
              );
            }
            return html
              .replace('<!-- site-metadata -->', metadata.join('\n'))
              .replace('<!-- site-logo -->', () => siteLogo)
              .replace('<!-- enquiry-form -->', () =>
                enquiryMarkup(process.env.VITE_STATIC_SHOWCASE),
              )
              .replace('<!-- work-previews -->', () => workPreviews())
              .replace('<!-- site-header -->', () => siteHeader(path))
              .replace('<!-- site-footer -->', () => siteFooter(path));
          },
        },
        generateBundle() {
          const robots = 'User-agent: *\nAllow: /\n';
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: origin ? `${robots}Sitemap: ${origin}/sitemap.xml\n` : robots,
          });
          if (origin) {
            const urls = publicPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`);
            this.emitFile({
              type: 'asset',
              fileName: 'sitemap.xml',
              source: [
                '<?xml version="1.0" encoding="UTF-8"?>',
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
                ...urls,
                '</urlset>',
                '',
              ].join('\n'),
            });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: Object.fromEntries(
          Object.entries(pages).map(([name, file]) => [name, resolve(import.meta.dirname, file)]),
        ),
      },
    },
  };
});
