import './redesign.css';
import { initEnquiryForm } from './enquiry-form.js';

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopStory = window.matchMedia(
  '(min-width: 761px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)',
);
const header = document.querySelector('.site-header');
const menu = document.querySelector('.mobile-nav');

menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
window.addEventListener('pageshow', () => {
  if (menu) menu.open = false;
});
if (menu) {
  document.addEventListener('pointerdown', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}

function setupHighlights() {
  const track = document.querySelector('.highlight-track');
  if (!track) return;
  const controls = document.querySelector('.highlight-controls');
  const back = controls.querySelector('[data-track-back]');
  const next = controls.querySelector('[data-track-next]');

  function shift(direction) {
    const button = direction < 0 ? back : next;
    if (button.getAttribute('aria-disabled') === 'true') return;
    const [first, second] = track.children;
    const cardStep = second.offsetLeft - first.offsetLeft;
    track.scrollBy({ left: cardStep * direction, behavior: motion.matches ? 'instant' : 'smooth' });
  }

  function updateButtons() {
    back.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute(
      'aria-disabled',
      String(track.scrollLeft >= track.scrollWidth - track.clientWidth - 1),
    );
  }

  back.addEventListener('click', () => shift(-1));
  next.addEventListener('click', () => shift(1));
  track.addEventListener('scroll', updateButtons, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    const card = event.target.closest('.highlight-card');
    const destination =
      event.key === 'ArrowLeft' ? card?.previousElementSibling : card?.nextElementSibling;
    if (!destination) return;
    event.preventDefault();
    destination.focus();
  });
  window.addEventListener('resize', updateButtons);
  controls.hidden = false;
  updateButtons();
}

function setupReveals() {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('is-pending', 'is-visible');
      observer.unobserve(target);
    }
  });
  document.querySelectorAll('[data-reveal]').forEach((target) => {
    if (target.getBoundingClientRect().top < window.innerHeight) return;
    target.classList.add('is-pending');
    observer.observe(target);
  });
}

function setupCounters() {
  const stats = document.querySelector('[data-stats]');
  if (!stats) return;
  const counts = [...stats.querySelectorAll('[data-count]')].map((node) => ({
    node,
    value: Number(node.textContent),
  }));
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;
      const start = performance.now();
      function count(now) {
        const progress = motion.matches ? 1 : Math.min(1, (now - start) / 900);
        for (const { node, value } of counts) {
          node.textContent = String(Math.floor(value * (1 - (1 - progress) ** 2)));
        }
        if (progress < 1) requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    },
    { threshold: 0.25 },
  );
  observer.observe(stats);
}

const clamp = (value) => Math.max(0, Math.min(value, 1));
const stories = [...document.querySelectorAll('.story')].map((section) => ({
  section,
  visual: section.querySelector('.story-motion'),
  lines: [...section.querySelectorAll('.story-lines li')],
  steps: [...section.querySelectorAll('.board-step')],
}));
const nearbyStories = new Set();
let framePending = false;

function setStoryProgress(story, progress) {
  story.visual.style.transform = `translateY(${6 - progress * 12}px) scale(${1 + progress * 0.13})`;
  story.lines.forEach((line, index) => {
    const visibility = index === 0 ? 1 : clamp((progress * 3.1 - index + 0.22) / 0.62);
    line.style.opacity = visibility;
    line.style.transform = `translateY(${(1 - visibility) * 26}px)`;
    story.steps[index].style.opacity = 0.18 + visibility * 0.82;
  });
}

function renderScroll() {
  framePending = false;
  header.classList.toggle('is-scrolled', window.scrollY >= 50);
  if (!desktopStory.matches || nearbyStories.size === 0) return;
  const top = header.offsetHeight;
  const viewport = window.innerHeight;
  const visibleStories = [...nearbyStories].map((story) => ({
    story,
    box: story.section.getBoundingClientRect(),
  }));
  for (const { story, box } of visibleStories) {
    setStoryProgress(story, clamp((top - box.top) / Math.max(1, box.height - viewport + top)));
  }
}

function scheduleScroll() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(renderScroll);
}

function configureStories() {
  for (const story of stories) {
    story.section.classList.toggle('is-pinned', desktopStory.matches);
    if (desktopStory.matches) continue;
    story.visual.style.removeProperty('transform');
    story.lines.forEach((line) => {
      line.style.removeProperty('opacity');
      line.style.removeProperty('transform');
    });
    story.steps.forEach((step) => step.style.removeProperty('opacity'));
  }
  scheduleScroll();
}
if ('IntersectionObserver' in window) {
  const storyObserver = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const story = stories.find(({ section }) => section === target);
        if (isIntersecting) nearbyStories.add(story);
        else nearbyStories.delete(story);
      }
      scheduleScroll();
    },
    { rootMargin: '30% 0px' },
  );
  stories.forEach(({ section }) => storyObserver.observe(section));
  if (stories.length) {
    configureStories();
    desktopStory.addEventListener('change', configureStories);
  }
  setupReveals();
  setupCounters();
}

window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
scheduleScroll();
setupHighlights();

if (document.body.classList.contains('page-home') && !import.meta.env.VITE_STATIC_SHOWCASE) {
  initEnquiryForm(document.querySelector('[data-enquiry-form]'));
}
