const navigation = [
  ['Portfolio', '/work/'],
  ['Services', '/capabilities/'],
  ['About Tyler', '/about/'],
];

function navLinks(path) {
  return navigation
    .map(([label, url]) => {
      const current = url === path ? 'page' : path.startsWith(url) ? 'location' : '';
      return `<a href="${url}"${current ? ` aria-current="${current}"` : ''}>${label}</a>`;
    })
    .join('');
}

export function siteHeader(path) {
  const home = path === '/';
  const enquiry = path === '/start-a-project/';
  const sectionLinks = home
    ? `<nav class="section-nav" aria-label="On this page">
        <div class="wrap section-nav-inner">
          <a href="#work">Highlights</a>
          <a href="#stories">Case studies</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>`
    : '';
  return `<a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="wordmark" href="/" aria-label="Tyler Daley home"><img src="/td-mark.svg" width="28" height="28" alt="" />Tyler Daley</a>
        <nav class="wide-nav" aria-label="Main navigation">${navLinks(path)}</nav>
        <a href="${home ? '#contact' : '/start-a-project/'}" class="button header-cta"${enquiry ? ' aria-current="page"' : ''}>Start a project <span aria-hidden="true">↗</span></a>
        <details class="mobile-nav">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">${navLinks(path)}</nav>
        </details>
      </div>
      ${sectionLinks}
    </header>`;
}

export function siteFooter(path) {
  const invitation = ['/', '/start-a-project/', '/404.html'].includes(path)
    ? ''
    : `<section class="invitation">
          <div class="wrap invitation-inner">
            <h2>Let’s talk about the work.</h2>
            <a class="button" href="/start-a-project/">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </section>`;
  return `${invitation}<footer class="site-footer">
      <div class="wrap footer-inner">
        <div><a class="wordmark" href="/">Tyler Daley</a><p>Software &amp; systems engineering.</p></div>
        <nav aria-label="Footer navigation">
          <a href="/capabilities/">Services</a><a href="/work/">Portfolio</a><a href="/about/">About Tyler</a><a href="/privacy/">Privacy</a>
        </nav>
      </div>
    </footer>`;
}
