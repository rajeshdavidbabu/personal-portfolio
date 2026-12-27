import { useEffect, useRef } from "react";

// A quiet boids flock behind the hero: separation, alignment, cohesion, no leader.
// Pauses off-screen and in background tabs; one still frame for prefers-reduced-motion.
type Bird = { x: number; y: number; vx: number; vy: number };

export const Flock = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    const birds: Bird[] = [];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const n = w < 700 ? 20 : 42;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 0.4 - Math.PI * 0.2; // mostly heading right
      birds.push({ x: Math.random() * w, y: h * (0.1 + Math.random() * 0.6), vx: Math.cos(a) * 0.6, vy: Math.sin(a) * 0.6 });
    }

    const color = () =>
      document.documentElement.classList.contains("dark") ? "rgba(108,155,255,0.30)" : "rgba(20,33,61,0.16)";

    const step = () => {
      const maxSpeed = 0.9, minSpeed = 0.45, view = 60, sep = 18;
      for (const b of birds) {
        let ax = 0, ay = 0, cx = 0, cy = 0, sx = 0, sy = 0, c = 0;
        for (const o of birds) {
          if (o === b) continue;
          const dx = o.x - b.x, dy = o.y - b.y, d = Math.hypot(dx, dy);
          if (d < view) {
            ax += o.vx; ay += o.vy; cx += o.x; cy += o.y; c++;
            if (d < sep && d > 0) { sx -= dx / d; sy -= dy / d; }
          }
        }
        if (c) {
          b.vx += (ax / c - b.vx) * 0.03 + ((cx / c - b.x) * 0.0006) + sx * 0.03;
          b.vy += (ay / c - b.vy) * 0.03 + ((cy / c - b.y) * 0.0006) + sy * 0.03;
        }
        // keep them in the sky band, a gentle drift to the right
        if (b.y < h * 0.06) b.vy += 0.02;
        if (b.y > h * 0.8) b.vy -= 0.02;
        b.vx += 0.002;
        const s = Math.hypot(b.vx, b.vy);
        const k = s > maxSpeed ? maxSpeed / s : s < minSpeed ? minSpeed / s : 1;
        b.vx *= k; b.vy *= k;
        b.x += b.vx; b.y += b.vy;
        if (b.x > w + 20) b.x = -20;
        if (b.x < -20) b.x = w + 20;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color();
      ctx.lineWidth = 1.3;
      ctx.lineCap = "round";
      const t = performance.now() / 260;
      for (let i = 0; i < birds.length; i++) {
        const b = birds[i];
        // a distant bird seen from the side: two wings in a shallow "v", tips flapping
        const flap = reduce ? 0.4 : Math.sin(t + i * 1.7); // -1 wings down, 1 wings up
        const span = 4.5 + (i % 3);
        const tip = -flap * 3;
        const tilt = Math.max(-0.35, Math.min(0.35, b.vy * 0.6));
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(tilt);
        ctx.beginPath();
        ctx.moveTo(-span, tip);
        ctx.quadraticCurveTo(-span * 0.45, tip * 0.2 - 1.2, 0, 1);
        ctx.quadraticCurveTo(span * 0.45, tip * 0.2 - 1.2, span, tip);
        ctx.stroke();
        ctx.restore();
      }
    };

    const loop = () => {
      if (visible && !document.hidden) { step(); draw(); }
      raf = requestAnimationFrame(loop);
    };

    if (reduce) {
      for (let i = 0; i < 120; i++) step();
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const onResize = () => { resize(); if (reduce) draw(); };
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(() => reduce && draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); mo.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
};

export default Flock;
