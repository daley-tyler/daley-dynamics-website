import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { initEnquiryForm } from './enquiry-form.js';
import { mountWave } from './hero-wave.js';
import { mountAxis } from './spiral-axis.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
if (/Chrom(e|ium)\//.test(navigator.userAgent)) document.documentElement.classList.add('chromium');

initEnquiryForm(document.querySelector('[data-enquiry-form]'));

const uses = document.querySelector('.uses');
const wave = document.querySelector('.wave');
const axis = document.querySelector('.uses-axis');
const track = document.querySelector('.track');
// On phones the hero wave lives between the header and the badge.
const heroRoom = () => ({
  top: document.querySelector('.hero-bar').getBoundingClientRect().bottom + 8,
  bottom: document.querySelector('.badge').getBoundingClientRect().top - 16,
});

// Hero entrances are CSS keyframes over a visible rest state. Each element
// drops its animation when done, so hover transforms work afterwards; if
// animations never start, everything is shown at once.
const entrances = [...document.querySelectorAll('.appear')];
entrances.forEach((el) =>
  el.addEventListener('animationend', () => el.classList.add('is-in'), { once: true }),
);
requestAnimationFrame(() =>
  requestAnimationFrame(() => {
    const running = entrances.some((el) =>
      el.getAnimations().some((a) => a.playState === 'running' || a.playState === 'finished'),
    );
    if (!running) entrances.forEach((el) => el.classList.add('is-in'));
  }),
);

const motion = gsap.matchMedia();

motion.add('(prefers-reduced-motion: reduce)', () => {
  const disposers = [
    mountWave(wave, { animate: false, room: heroRoom }),
    mountAxis(axis, {
      animate: false,
      spiral: () => ({ at: 0, radius: 380, turn: 40, rise: innerHeight * 0.25, track }),
    }).dispose,
  ];
  return () => disposers.forEach((dispose) => dispose());
});

motion.add('(prefers-reduced-motion: no-preference)', () => {
  const root = document.documentElement;
  root.classList.add('motion');

  // Lenis runs on GSAP's ticker so ScrollTrigger reads the same frame.
  const lenis = new Lenis({ autoRaf: false, anchors: true });
  const raf = (time) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  const disposeWave = mountWave(wave, { animate: true, room: heroRoom });

  // Section headlines rise line by line from behind a mask.
  document.querySelectorAll('[data-split]').forEach((heading) => {
    SplitText.create(heading, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        }),
    });
  });

  gsap.set('[data-reveal]', { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (items) =>
      gsap.to(items, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.09, ease: 'power3.out' }),
  });

  // The page starts in the black hero and stays dark through the work
  // section, then fades to light for the sections after it.
  const night = document.querySelector('.night');
  gsap.set(night, { autoAlpha: 1 });
  gsap.fromTo(
    night,
    { autoAlpha: 1 },
    {
      autoAlpha: 0,
      ease: 'none',
      immediateRender: false,
      scrollTrigger: { trigger: uses, start: 'bottom 55%', end: 'bottom 12%', scrub: true },
    },
  );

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
      ease: 'power3.out',
      onUpdate: write,
      scrollTrigger: { trigger: figure, start: 'top 88%', once: true },
    });
  });

  return () => {
    root.classList.remove('motion');
    disposeWave();
    gsap.ticker.remove(raf);
    lenis.destroy();
  };
});

// The work cards wind around a vertical axis. Scrolling turns the spiral so
// each card swings round to the front in turn, then settles on it. Reduced
// motion keeps the plain swipeable row.
motion.add('(prefers-reduced-motion: no-preference)', () => {
  const cards = gsap.utils.toArray('.card', uses);
  const counter = uses.querySelector('[data-spiral-index]');
  const last = cards.length - 1;
  const state = { at: 0 };
  let shape;
  let shown = '';

  const measure = () => {
    const narrow = innerWidth <= 800;
    const width = cards[0].offsetWidth;
    shape = {
      radius: width * (narrow ? 0.9 : 1.2),
      turn: narrow ? 34 : 40,
      rise: innerHeight * (narrow ? 0.2 : 0.25),
      // On phones a departing card rises into the heading, so it fades faster.
      fadeAbove: narrow ? 0.75 : 0.42,
    };
    uses.style.height = innerHeight * (1 + last * 0.75) + 'px';
  };

  const render = () => {
    const { radius, turn, rise, fadeAbove } = shape;
    cards.forEach((card, index) => {
      const offset = index - state.at;
      const angle = offset * turn;
      const radians = (angle * Math.PI) / 180;
      gsap.set(card, {
        xPercent: -50,
        yPercent: -50,
        x: Math.sin(radians) * radius,
        y: offset * rise,
        z: (Math.cos(radians) - 1) * radius,
        rotationY: angle,
        autoAlpha: Math.max(0, 1 - Math.abs(offset) * (offset < 0 ? fadeAbove : 0.42)),
        zIndex: 100 - Math.round(Math.abs(offset) * 10),
      });
    });
    const label = String(Math.round(state.at) + 1).padStart(2, '0');
    if (label !== shown) counter.textContent = shown = label;
  };

  uses.classList.add('spiral');
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);
  // The backdrop reads the spiral's live position, so it turns with the cards.
  const backdrop = mountAxis(axis, {
    animate: true,
    spiral: () => ({ at: state.at, ...shape, track }),
  });
  gsap.to(state, {
    at: last,
    ease: 'none',
    onUpdate: render,
    scrollTrigger: {
      trigger: uses,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      snap: { snapTo: 1 / last, duration: { min: 0.25, max: 0.6 }, ease: 'power2.inOut' },
      onRefresh: () => {
        render();
        backdrop.resize();
      },
    },
  });
  render();

  return () => {
    backdrop.dispose();
    ScrollTrigger.removeEventListener('refreshInit', measure);
    uses.classList.remove('spiral');
    uses.style.removeProperty('height');
    gsap.set(cards, { clearProps: 'all' });
    counter.textContent = '01';
  };
});

// The line between the three steps draws itself as they arrive.
motion.add(
  { wide: '(min-width: 801px)', calm: '(prefers-reduced-motion: no-preference)' },
  ({ conditions }) => {
    if (!conditions.calm) return;
    const steps = gsap.utils.toArray('.step');
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: '.steps', start: 'top 78%', end: 'bottom 62%', scrub: 0.6 },
    });
    timeline.from(
      '.steps-line',
      { [conditions.wide ? 'scaleX' : 'scaleY']: 0, ease: 'none', duration: 1 },
      0,
    );
    steps.forEach((step, index) => {
      timeline.from(
        step,
        { autoAlpha: 0, y: 32, duration: 0.28, ease: 'power2.out' },
        index * 0.36,
      );
    });
  },
);

// Glass surfaces catch a highlight that follows the cursor.
motion.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
  const cleanups = [...document.querySelectorAll('.glass')].map((el) => {
    const move = (e) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty('--shine', ((e.clientX - box.left) / box.width) * 100 + '%');
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  });
  return () => cleanups.forEach((cleanup) => cleanup());
});
