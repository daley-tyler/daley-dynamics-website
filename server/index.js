import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';

import { createEmailSender } from './enquiry/email.js';
import { createEnquiryHandler, isEnquiryRequest } from './enquiry/handler.js';
import { InMemoryRateLimiter } from './enquiry/rate-limit.js';
import { productionOrigin, publicPaths } from '../src/site-config.js';

const production = process.argv.includes('--production');
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 5173);
const root = resolve(import.meta.dirname, '..');
const distribution = resolve(root, 'dist');
const siteOrigin = production ? productionOrigin(process.env.SITE_URL) : '';
const indexable = Boolean(siteOrigin);
const trustProxy = process.env.TRUST_PROXY === 'true';
const directoryPaths = new Set(publicPaths.slice(1).map((path) => path.slice(0, -1)));

const limiter = new InMemoryRateLimiter();
const handleEnquiry = createEnquiryHandler({
  sendEnquiry: createEmailSender(process.env),
  limiter,
});

let vite;
if (!production) {
  const { createServer: createViteServer } = await import('vite');
  vite = await createViteServer({
    root,
    appType: 'mpa',
    server: { middlewareMode: true },
  });
}

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

async function serveFile(request, response, filePath, status = 200) {
  const file = await stat(filePath);
  if (!file.isFile()) throw new Error('Not a file');
  const suffix = extname(filePath);
  const fingerprinted = /\/assets\/[^/]+-[A-Za-z0-9_-]{8,}\.(?:css|js|woff2)$/.test(filePath);
  response.writeHead(status, {
    'Content-Type': contentTypes[suffix] || 'application/octet-stream',
    'Content-Length': file.size,
    'Cache-Control':
      suffix === '.html'
        ? 'no-cache'
        : fingerprinted
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=0, must-revalidate',
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  const stream = createReadStream(filePath);
  stream.on('error', () => response.destroy());
  response.on('close', () => stream.destroy());
  stream.pipe(response);
}

async function notFound(request, response) {
  response.setHeader('X-Robots-Tag', 'noindex');
  try {
    if (!vite) {
      await serveFile(request, response, resolve(distribution, '404.html'), 404);
      return;
    }
    const source = await readFile(resolve(root, '404.html'), 'utf8');
    const html = await vite.transformIndexHtml('/404.html', source);
    response.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
    });
    response.end(request.method === 'HEAD' ? undefined : html);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(request.method === 'HEAD' ? undefined : 'Page not found');
  }
}

async function serveProduction(request, response) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }

  let url;
  let pathname;
  try {
    url = new URL(request.url, 'http://local');
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }
  if (directoryPaths.has(pathname)) {
    response.writeHead(308, { Location: `${pathname}/${url.search}` });
    response.end();
    return;
  }
  const relativePath = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
  const filePath = resolve(distribution, `.${relativePath}`);
  if (filePath !== distribution && !filePath.startsWith(`${distribution}${sep}`)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  if (pathname === '/404.html') {
    await notFound(request, response);
    return;
  }
  try {
    await serveFile(request, response, filePath);
  } catch {
    await notFound(request, response);
  }
}

// The protocol the visitor used, as reported by a trusted reverse proxy that terminates TLS.
function forwardedProtocol(request) {
  const value = request.headers['x-forwarded-proto'];
  return typeof value === 'string' ? value.split(',')[0].trim().toLowerCase() : '';
}

const server = createServer((request, response) => {
  // With a confirmed HTTPS origin, send plain-HTTP visits to it and tell browsers to stay on HTTPS.
  if (siteOrigin) {
    if (trustProxy && forwardedProtocol(request) === 'http') {
      const path = request.url?.startsWith('/') ? request.url : '/';
      response.writeHead(308, { Location: siteOrigin + path });
      response.end();
      return;
    }
    response.setHeader('Strict-Transport-Security', 'max-age=31536000');
  }
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (!indexable) response.setHeader('X-Robots-Tag', 'noindex');
  if (production) {
    response.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; img-src 'self' data:; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
    );
  }
  if (isEnquiryRequest(request)) {
    void handleEnquiry(request, response);
    return;
  }
  if (vite) {
    vite.middlewares(request, response, () => void notFound(request, response));
    return;
  }
  void serveProduction(request, response);
});

server.requestTimeout = 20_000;
server.headersTimeout = 25_000;

server.listen(port, host, () => {
  console.info(
    `Daley Dynamics ${production ? 'production' : 'development'} server: http://${host}:${server.address().port}`,
  );
});

async function shutdown() {
  server.close();
  await vite?.close();
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
