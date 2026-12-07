const navigation = [
  ['Work', '/work/'],
  ['Capabilities', '/capabilities/'],
  ['About', '/about/'],
  ['Start a project', '/start-a-project/'],
];

function navLinks(path) {
  return navigation
    .map(([label, url], index) => {
      const current = url === path ? ' aria-current="page"' : '';
      const button = index === 3 ? ' class="button"' : '';
      return `<a href="${url}"${current}${button}>${label}${index === 3 ? ' <span aria-hidden="true">↗</span>' : ''}</a>`;
    })
    .join('');
}

export function siteHeader(path) {
  return `<a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="wordmark" href="/" aria-label="Daley Dynamics home">
          <picture>
            <source srcset="/assets/daley-dynamics-logo.webp" type="image/webp" />
            <img src="/assets/daley-dynamics-logo.png" width="1400" height="560" alt="" />
          </picture>
        </a>
        <nav class="wide-nav" aria-label="Main navigation">${navLinks(path)}</nav>
        <details class="mobile-nav">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">${navLinks(path)}</nav>
        </details>
      </div>
    </header>`;
}

export function siteFooter(path) {
  const invitation =
    path === '/start-a-project/' || path === '/404.html'
      ? ''
      : `<section class="invitation">
          <div class="wrap invitation-inner">
            <div><p class="eyebrow">Have something in mind?</p><h2>Let’s talk about<br />the work.</h2></div>
            <a class="button button-dark" href="/start-a-project/">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </section>`;
  return `${invitation}<footer class="site-footer">
      <div class="wrap footer-inner">
        <div><a class="wordmark" href="/">DALEY DYNAMICS</a><p>Independent software engineering.</p></div>
        <nav aria-label="Footer navigation">
          <a href="/capabilities/">Capabilities</a><a href="/work/">Work</a><a href="/about/">About</a><a href="/privacy/">Privacy</a>
        </nav>
      </div>
    </footer>`;
}
