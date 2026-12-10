// Signal from noise: fine light lines enter scattered on the left and gather
// into one calm, coherent band as they travel right. Drawn on a 2D canvas so
// the hero needs no video or third-party media.

const LINES = 80;
const STEP = 7;

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function mountWave(canvas, { animate, rest: restAt, glow = 1, room }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let time = 7;
  let visible = true;
  let gap = null;
  const start = restAt ?? 0.33;
  const pointer = { x: 0.62, y: start, tx: 0.62, ty: start };
  // Each line gets a fixed personality, so the scatter reads as many sources.
  const lines = Array.from({ length: LINES }, (_, i) => ({
    lane: i / (LINES - 1) - 0.5,
    phase: (i * 2.399) % (Math.PI * 2),
    wobble: 0.55 + ((i * 7.31) % 1) * 0.9,
  }));

  function resize() {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 1.6);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // room() returns the free band (viewport px) the wave should live in on
    // phones, e.g. between the header and the badge.
    const free = room?.();
    gap =
      free && free.bottom > free.top
        ? { mid: (free.top + free.bottom) / 2 - box.top, size: free.bottom - free.top }
        : null;
    if (!animate || !visible) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1;
    // On phones the copy fills most of the screen, so the wave is sized to
    // the free band above it rather than to the whole canvas.
    const narrow = width < 800;
    const fitted = narrow && gap;
    const scale = fitted ? gap.size / 0.225 : height;
    const rest = fitted ? gap.mid / height : (restAt ?? (narrow ? 0.21 : 0.33));
    const centre = height * rest;
    const fan = scale * (narrow ? 0.2 : 0.42);
    const sway = narrow ? 0.45 : 1;
    const band = Math.max(10, scale * 0.03);
    const reach = Math.max(0.08, 1 - Math.abs(pointer.y - rest) * 1.4);
    for (const line of lines) {
      const core = 1 - Math.abs(line.lane) * 2;
      ctx.strokeStyle = `rgba(214, 224, 255, ${(0.045 + core * core * 0.27) * glow})`;
      ctx.beginPath();
      for (let x = -STEP; x <= width + STEP; x += STEP) {
        const u = x / width;
        const order = smoothstep(0.04, 0.66, u);
        const spread = fan + (band - fan) * order;
        const swell =
          (Math.sin(u * 6.2 + time * 0.32) * scale * 0.07 +
            Math.sin(u * 2.3 - time * 0.21 + 1.3) * scale * 0.035) *
          sway;
        const noise =
          (1 - order) *
          scale *
          0.07 *
          sway *
          Math.sin(u * 11 * line.wobble + line.phase + time * 0.9 * line.wobble);
        const lift =
          (pointer.y - rest) * scale * 0.22 * reach * Math.exp(-((u - pointer.x) ** 2) / 0.03);
        const y = centre + swell + line.lane * spread + noise + lift;
        if (x === -STEP) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  function tick(now) {
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    time += dt;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (animate && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  const move = (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.tx = (event.clientX - box.left) / box.width;
    pointer.ty = (event.clientY - box.top) / box.height;
  };
  const hover = animate && matchMedia('(hover: hover)').matches;
  if (hover) window.addEventListener('pointermove', move, { passive: true });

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
  document.fonts?.ready.then(resize);

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    seen.disconnect();
    document.removeEventListener('visibilitychange', sync);
    if (hover) window.removeEventListener('pointermove', move);
  };
}
