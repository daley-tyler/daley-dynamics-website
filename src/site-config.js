export const pages = {
  home: 'index.html',
  capabilities: 'capabilities/index.html',
  work: 'work/index.html',
  forecasting: 'work/operational-analytics/index.html',
  knowledge: 'work/business-server-knowledge-system/index.html',
  about: 'about/index.html',
  enquiry: 'start-a-project/index.html',
  privacy: 'privacy/index.html',
  missing: '404.html',
};

export const publicPaths = Object.values(pages)
  .filter((file) => file !== pages.missing)
  .map((file) => '/' + file.replace(/index\.html$/, ''));

export function productionOrigin(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && url.href === url.origin + '/') return url.origin;
  } catch {
    // An absent or mistyped configuration keeps the site out of search indexes.
  }
  return '';
}
