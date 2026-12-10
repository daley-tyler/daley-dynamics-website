// The work section's backdrop: the axis the spiral gallery turns around.
// A vertical shaft of light, faint orbit rings, and the helix the cards
// travel along traced in fine points. It reads the spiral's position, so
// it turns with the cards, and drifts slowly on its own between scrolls.

const PERSPECTIVE = 1500; // matches the .track perspective in CSS
const POINTS = 320;
const SPAN = 3.4; // cards' worth of helix drawn either side of the front

export function mountAxis(canvas, { animate, spiral }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  let width = 0;
  let height = 0;
  let centre = { x: 0, y: 0 };
  let top = 0;
  let frame = 0;
  let last = 0;
  let drift = 0;
  let visible = true;

  function resize() {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 1.6);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const track = spiral().track.getBoundingClientRect();
    centre = {
      x: track.left + track.width / 2 - box.left,
      y: track.top + track.height / 2 - box.top,
    };
    // The shaft starts where the cards do, so it never runs through the copy.
    top = Math.max(0, track.top - box.top);
    if (!animate || !visible) draw();
  }

  function project(offset, radius, turn, rise) {
    const angle = (offset * turn * Math.PI) / 180;
    const depth = (Math.cos(angle) - 1) * radius;
    const scale = PERSPECTIVE / (PERSPECTIVE - depth);
    return {
      x: centre.x + Math.sin(angle) * radius * scale,
      y: centre.y + offset * rise * scale,
      near: (Math.cos(angle) + 1) / 2,
      scale,
    };
  }

  function draw() {
    const { at, radius, turn, rise } = spiral();
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    // The shaft: a wide soft falloff and a fine bright core.
    const fade = ctx.createLinearGradient(0, top, 0, height);
    fade.addColorStop(0, 'rgba(255,255,255,0)');
    fade.addColorStop(0.5, 'rgba(255,255,255,1)');
    fade.addColorStop(1, 'rgba(255,255,255,0)');
    // The glow is a tall ellipse, so it fades at its ends as well as its sides.
    const reach = (height - top) / 2;
    ctx.save();
    ctx.translate(centre.x, top + reach);
    ctx.scale(1, reach / 160);
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, 160);
    halo.addColorStop(0, 'rgba(210,222,255,0.13)');
    halo.addColorStop(1, 'rgba(210,222,255,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(-160, -160, 320, 320);
    ctx.restore();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = fade;
    ctx.fillRect(centre.x - 0.75, top, 1.5, height - top);
    ctx.globalAlpha = 1;

    // Orbit rings, seen slightly from above, one per card's height.
    ctx.lineWidth = 1;
    for (let ring = -3; ring <= 3; ring++) {
      const offset = ring - (at % 1);
      const y = centre.y + offset * rise;
      const alpha = 0.07 * Math.max(0, 1 - Math.abs(offset) / 3.2);
      if (alpha <= 0) continue;
      ctx.strokeStyle = `rgba(214,224,255,${alpha})`;
      ctx.beginPath();
      ctx.ellipse(centre.x, y, radius, radius * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // The helix the cards travel along. Points sit at fixed places on the
    // path, so they move with the cards on scroll, and stream slowly upward.
    const step = (SPAN * 2) / POINTS;
    const flow = ((-drift % step) + step) % step;
    const first = Math.floor((at - SPAN) / step) * step + flow;
    for (let i = 0; i <= POINTS + 1; i++) {
      const offset = first + i * step - at;
      if (Math.abs(offset) > SPAN) continue;
      const point = project(offset, radius, turn, rise);
      const edge = Math.max(0, 1 - Math.abs(offset) / SPAN);
      const alpha = (0.14 + point.near * 0.8) * edge;
      if (alpha < 0.01) continue;
      ctx.fillStyle = `rgba(226,232,255,${alpha})`;
      const size = (0.9 + point.near * 1.7) * point.scale;
      ctx.fillRect(point.x - size / 2, point.y - size / 2, size, size);
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function tick(now) {
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    drift += dt * 0.06;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (animate && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  seen.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  resize();
  sync();

  return {
    redraw: () => !animate && draw(),
    resize,
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', sync);
    },
  };
}
