// Still pages: ordinary top-to-bottom pages. Motion is limited to a short
// entrance, quiet reveals as sections arrive, count-ups and the hero chart
// drawing itself. Nothing is pinned or scroll-driven.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SVG = 'http://www.w3.org/2000/svg';
const bar = document.querySelector('.bar');

const onScroll = () => bar?.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// The phone menu closes on Escape, on a link, and when tapping elsewhere.
const menu = document.querySelector('.menu');
if (menu) {
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu
    .querySelectorAll('a')
    .forEach((link) => link.addEventListener('click', () => (menu.open = false)));
}

// A small seeded random, so each chart looks the same on every visit.
function seeded(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function el(name, attributes, parent) {
  const node = document.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  parent?.append(node);
  return node;
}

function frame(svg) {
  el('line', { class: 'axis', x1: 40, y1: 20, x2: 40, y2: 360 }, svg);
  el('line', { class: 'axis', x1: 40, y1: 360, x2: 580, y2: 360 }, svg);
}

// Scattered observations with the trend running through them.
function scatter(svg) {
  const random = seeded(11);
  frame(svg);
  for (let i = 0; i < 170; i++) {
    const x = 50 + random() * 520;
    const trend = 330 - (x - 50) * 0.48;
    const spread = (random() + random() + random() - 1.5) * 70;
    el(
      'circle',
      {
        class: 'dot',
        cx: x,
        cy: trend + spread,
        r: 1.2 + random() * 1.6,
        opacity: 0.25 + random() * 0.6,
      },
      svg,
    );
  }
  el('path', { class: 'trace', d: 'M50 334 C 200 270, 360 210, 570 80' }, svg);
}

// SKU demand ranked high to low, with the cumulative share curving over it.
function pareto(svg) {
  const defs = el('defs', {}, svg);
  const fill = el('linearGradient', { id: 'bar-fill', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 0.55 }, fill);
  el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0.04 }, fill);
  frame(svg);
  const count = 28;
  const width = 520 / count;
  const shares = Array.from({ length: count }, (_, i) => Math.exp(-i * 0.19));
  const total = shares.reduce((sum, value) => sum + value, 0);
  let running = 0;
  const points = [];
  shares.forEach((share, i) => {
    const height = (share / shares[0]) * 300;
    el(
      'rect',
      { class: 'bar-shape', x: 46 + i * width, y: 360 - height, width: width - 4, height, rx: 2 },
      svg,
    );
    running += share / total;
    points.push(`${46 + i * width + width / 2} ${360 - running * 330}`);
  });
  el('path', { class: 'trace', d: 'M' + points.join(' L') }, svg);
}

// Separate systems, each joined to one assistant in the middle.
function nodes(svg) {
  const random = seeded(4);
  const centre = { x: 310, y: 190 };
  const spokes = 9;
  for (let ring = 1; ring <= 3; ring++) {
    el('circle', { class: 'axis', cx: centre.x, cy: centre.y, r: ring * 58, fill: 'none' }, svg);
  }
  for (let i = 0; i < spokes; i++) {
    const angle = (i / spokes) * Math.PI * 2 + 0.3;
    const reach = 120 + random() * 54;
    const x = centre.x + Math.cos(angle) * reach;
    const y = centre.y + Math.sin(angle) * reach;
    el('path', { class: 'trace', d: `M${centre.x} ${centre.y} L${x} ${y}`, opacity: 0.55 }, svg);
    el('circle', { class: 'dot', cx: x, cy: y, r: 4 }, svg);
  }
  el('circle', { class: 'dot', cx: centre.x, cy: centre.y, r: 9 }, svg);
}

const painters = { scatter, pareto, nodes };
document.querySelectorAll('[data-art]').forEach((svg) => painters[svg.dataset.art]?.(svg));

const motion = gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)', () => {
  document.documentElement.classList.add('motion');

  gsap.from('.page-hero > div > *', {
    opacity: 0,
    y: 24,
    duration: 0.9,
    stagger: 0.1,
    ease: 'expo.out',
    delay: 0.1,
  });

  // The hero chart draws its lines and settles its points in.
  document.querySelectorAll('[data-art]').forEach((svg) => {
    svg.querySelectorAll('.trace').forEach((path) => {
      const length = path.getTotalLength();
      gsap.fromTo(
        path,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', delay: 0.5 },
      );
    });
    gsap.from(svg.querySelectorAll('.dot, .bar-shape'), {
      opacity: 0,
      scale: 0.4,
      transformOrigin: 'center bottom',
      duration: 0.8,
      stagger: { amount: 0.9 },
      ease: 'power3.out',
      delay: 0.2,
    });
  });

  // Sections fade up as they arrive. Neighbours that arrive together are
  // staggered slightly. CSS does the motion, so nothing can stall hidden.
  const seen = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          entry.target.style.setProperty('--delay', index * 0.08 + 's');
          entry.target.classList.add('in');
          seen.unobserve(entry.target);
        });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((item) => seen.observe(item));

  // Figures count up from zero once they come into view.
  document.querySelectorAll('[data-count]').forEach((figure) => {
    const target = Number(figure.dataset.count);
    const decimals = Number(figure.dataset.decimals || 0);
    const state = { value: 0 };
    const write = () => {
      figure.textContent = state.value.toLocaleString('en-NZ', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    };
    write();
    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: write,
      scrollTrigger: { trigger: figure, start: 'top 90%', once: true },
    });
  });

  return () => {
    seen.disconnect();
    document.documentElement.classList.remove('motion');
  };
});
