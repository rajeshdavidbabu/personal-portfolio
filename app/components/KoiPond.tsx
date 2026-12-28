import { useEffect, useRef } from "react";
import { createWater, type Water } from "./water";

// Koi swimming under the whole page. They travel in groups of 3 to 7 using the boids rules
// (keep apart, line up, stay together). A group wanders between random points, leaves, and a
// new one arrives from another edge a few seconds later. Still frame for reduced motion.
// A click is like food on the water: they dart to it, mill around, then drift apart again.

type Point = { x: number; y: number };
type Tone = "white" | "red" | "ink" | "gold" | "orange";
type Paint = { body: string; edge: string; fin: string };
type Patch = { t: number; half: number; side: number; reach: number; tone: Tone; wobble: number };
type Coat = { base: Tone; patches: Patch[]; cap?: boolean };
type Koi = Point & {
  angle: number;
  speed: number;
  pace: number;
  length: number;
  phase: number;
  drift: number;
  spine: Point[];
  notice: number; // ms until it notices the splash
  eat: number; // ms it still wants to spend at the spot
  calm: number; // ms of drifting apart left
  slot: Point; // its own place around the spot, in body lengths
  coat: Coat;
};
type School = { fish: Koi[]; target: Point; stops: number; wait: number };

const JOINTS = 16;
// Half-width of the body along its length, nose to tail root, as a share of the length.
const PROFILE = [0.03, 0.068, 0.088, 0.1, 0.107, 0.11, 0.108, 0.102, 0.093, 0.082, 0.07, 0.058, 0.047, 0.037, 0.029, 0.024];

const DRIFT_APART = 6000;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const turnTo = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

// Each theme has its own koi colours: on white paper the pale fish need warmer fins and a
// firmer outline, on dark water the black fish need a lighter body and a bright rim.
const light: Record<Tone, Paint> = {
  white: { body: "#fff6ea", edge: "#cfa98a", fin: "#f0c9ad" },
  red: { body: "#e5432a", edge: "#b52f1a", fin: "#f0a58f" },
  ink: { body: "#2b3245", edge: "#171c29", fin: "#6b7489" },
  gold: { body: "#f2b233", edge: "#c1801a", fin: "#f5cd79" },
  orange: { body: "#f3752e", edge: "#c44f12", fin: "#f8b083" },
};
const dark: Record<Tone, Paint> = {
  white: { body: "#fff8ef", edge: "#ffffff", fin: "#cfd6e6" },
  red: { body: "#ff5436", edge: "#ff8068", fin: "#ff9d89" },
  ink: { body: "#46557a", edge: "#8ea0c8", fin: "#7384ab" },
  gold: { body: "#ffc247", edge: "#ffdc92", fin: "#e8b75a" },
  orange: { body: "#ff8a42", edge: "#ffb585", fin: "#e88d58" },
};

const patches = (tone: Tone, count: number, half: [number, number]) =>
  Array.from({ length: count }, (_, i): Patch => ({
    t: 0.12 + ((i + rand(0.25, 0.75)) / count) * 0.76,
    half: rand(...half),
    side: rand(-0.45, 0.45),
    reach: rand(0.6, 1.05),
    tone,
    wobble: rand(0, 6),
  }));

// The classic koi varieties.
const coats: (() => Coat)[] = [
  () => ({ base: "white", patches: patches("red", pick([2, 3]), [0.09, 0.14]) }), // Kohaku
  () => ({ base: "white", patches: patches("red", pick([2, 3]), [0.09, 0.14]) }),
  () => ({ base: "white", patches: [...patches("red", 2, [0.09, 0.13]), ...patches("ink", 3, [0.025, 0.05])] }), // Sanke
  () => ({ base: "ink", patches: [...patches("white", 2, [0.06, 0.1]), ...patches("red", 2, [0.07, 0.11])] }), // Showa
  () => ({ base: "white", patches: [], cap: true }), // Tancho
  () => ({ base: "gold", patches: [] }), // Ogon
  () => ({ base: "orange", patches: patches("white", 1, [0.05, 0.08]) }), // Benigoi
  () => ({ base: "orange", patches: [] }),
];

// A random place around the food, in body lengths.
const nearFood = (): Point => {
  const a = rand(0, Math.PI * 2);
  const d = rand(0.3, 1.2);
  return { x: Math.cos(a) * d, y: Math.sin(a) * d };
};

const newKoi = (x: number, y: number, angle: number, length: number): Koi => ({
  x,
  y,
  angle,
  speed: 0.8,
  pace: rand(0.85, 1.15),
  length,
  phase: rand(0, 6),
  drift: rand(0, 1000),
  coat: pick(coats)(),
  notice: 0,
  eat: 0,
  calm: 0,
  slot: { x: 0, y: 0 },
  spine: Array.from({ length: JOINTS }, (_, i) => {
    const d = (i / (JOINTS - 1)) * length;
    return { x: x - Math.cos(angle) * d, y: y - Math.sin(angle) * d };
  }),
});

// A closed, smooth outline through the points.
const smooth = (c: CanvasRenderingContext2D, pts: Point[]) => {
  const n = pts.length;
  c.beginPath();
  c.moveTo((pts[n - 1].x + pts[0].x) / 2, (pts[n - 1].y + pts[0].y) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    c.quadraticCurveTo(p.x, p.y, (p.x + q.x) / 2, (p.y + q.y) / 2);
  }
  c.closePath();
};

const drawKoi = (c: CanvasRenderingContext2D, k: Koi, isDark: boolean, bend: Water["bend"]) => {
  const L = k.length;
  const { coat } = k;
  const paint = isDark ? dark : light;
  const { body, edge: rim, fin: finColor } = paint[coat.base];

  // The swim wave: almost nothing at the head, widest at the tail.
  const raw = k.spine;
  const dir = (i: number) => {
    const a = raw[Math.max(0, i - 1)];
    const b = raw[Math.min(JOINTS - 1, i + 1)];
    return Math.atan2(a.y - b.y, a.x - b.x);
  };
  const mid = raw.map((p, i) => {
    const u = i / (JOINTS - 1);
    const off = Math.sin(k.phase - u * 4.2) * L * 0.05 * u ** 1.6;
    const a = dir(i) + Math.PI / 2;
    return bend({ x: p.x + Math.cos(a) * off, y: p.y + Math.sin(a) * off });
  });
  const heading = mid.map((_, i) => {
    const a = mid[Math.max(0, i - 1)];
    const b = mid[Math.min(JOINTS - 1, i + 1)];
    return Math.atan2(a.y - b.y, a.x - b.x);
  });
  // A point on the body: t along it (0 nose, 1 tail root), side -1 to 1 across it.
  const at = (t: number, side: number): Point => {
    const f = Math.min(Math.max(t, 0), 1) * (JOINTS - 1);
    const i = Math.min(Math.floor(f), JOINTS - 2);
    const m = f - i;
    const w = (PROFILE[i] * (1 - m) + PROFILE[i + 1] * m) * L * side;
    const a = heading[i] + Math.PI / 2;
    return bend({
      x: mid[i].x * (1 - m) + mid[i + 1].x * m + Math.cos(a) * w,
      y: mid[i].y * (1 - m) + mid[i + 1].y * m + Math.sin(a) * w,
    });
  };
  const outline = [
    ...mid.map((_, i) => at(i / (JOINTS - 1), 1)),
    ...mid.map((_, i) => at(1 - i / (JOINTS - 1), -1)),
  ];

  // Tail: a soft forked fan that trails behind the last bend.
  const root = mid[JOINTS - 1];
  const back = heading[JOINTS - 1] + Math.PI + Math.sin(k.phase - 5) * 0.35;
  const polar = (o: Point, a: number, r: number): Point => ({ x: o.x + Math.cos(a) * r, y: o.y + Math.sin(a) * r });
  const tail = () => {
    const l = polar(root, back + 0.42, L * 0.3);
    const r = polar(root, back - 0.42, L * 0.3);
    const notch = polar(root, back, L * 0.17);
    const l1 = polar(root, back + 0.55, L * 0.15);
    const r1 = polar(root, back - 0.55, L * 0.15);
    c.beginPath();
    c.moveTo(root.x, root.y);
    c.quadraticCurveTo(l1.x, l1.y, l.x, l.y);
    c.quadraticCurveTo(notch.x, notch.y, notch.x, notch.y);
    c.quadraticCurveTo(notch.x, notch.y, r.x, r.y);
    c.quadraticCurveTo(r1.x, r1.y, root.x, root.y);
    c.closePath();
  };
  // Paired fins, swept back and rowing gently.
  const fin = (t: number, side: 1 | -1, size: number, sweep: number) => {
    const o = at(t, side * 0.8);
    const i = Math.round(t * (JOINTS - 1));
    const a = heading[i] + side * (sweep + Math.sin(k.phase * 0.5 + (side > 0 ? 0 : 0.8)) * 0.16);
    const tip = polar(o, a, L * size);
    const front = polar(o, a - side * 0.5, L * size * 0.75);
    const rear = polar(o, a + side * 0.62, L * size * 0.8);
    c.beginPath();
    c.moveTo(o.x, o.y);
    c.quadraticCurveTo(front.x, front.y, tip.x, tip.y);
    c.quadraticCurveTo(rear.x, rear.y, o.x, o.y);
    c.closePath();
  };
  const fins = () => {
    for (const s of [1, -1] as const) {
      fin(0.27, s, 0.2, 2.05);
      c.fill();
      fin(0.62, s, 0.11, 2.35);
      c.fill();
    }
    tail();
    c.fill();
  };

  // Shadow on the pond floor.
  c.save();
  c.translate(L * 0.07, L * 0.13);
  c.fillStyle = isDark ? "rgba(0,0,0,0.38)" : "rgba(24,54,82,0.13)";
  smooth(c, outline);
  c.fill();
  tail();
  c.fill();
  c.restore();

  c.fillStyle = finColor;
  c.globalAlpha = 0.85;
  fins();
  c.globalAlpha = 1;

  smooth(c, outline);
  c.fillStyle = body;
  c.fill();
  c.save();
  c.clip();
  for (const p of coat.patches) {
    const edge = (sign: 1 | -1) =>
      Array.from({ length: 9 }, (_, i) => {
        const u = -1 + (i / 8) * 2;
        const bulge = Math.sqrt(1 - u * u * 0.96) * (1 + 0.22 * Math.sin(u * 5 + p.wobble * sign));
        return at(p.t + u * p.half, p.side + sign * p.reach * bulge);
      });
    smooth(c, [...edge(1), ...edge(-1).reverse()]);
    c.fillStyle = paint[p.tone].body;
    c.fill();
  }
  if (coat.cap) {
    const o = at(0.13, 0);
    c.beginPath();
    c.arc(o.x, o.y, L * 0.052, 0, Math.PI * 2);
    c.fillStyle = paint.red.body;
    c.fill();
  }
  // Rounded body: darker along the flanks, a soft light along the back.
  smooth(c, outline);
  c.strokeStyle = isDark ? "rgba(10,18,40,0.22)" : "rgba(92,48,20,0.12)";
  c.lineWidth = L * 0.07;
  c.stroke();
  c.beginPath();
  for (let i = 0; i <= 10; i++) {
    const p = at(0.1 + i * 0.07, -0.28);
    if (i) c.lineTo(p.x, p.y);
    else c.moveTo(p.x, p.y);
  }
  c.strokeStyle = "rgba(255,255,255,0.28)";
  c.lineWidth = L * 0.035;
  c.lineCap = "round";
  c.stroke();
  c.restore();
  smooth(c, outline);
  c.strokeStyle = rim;
  c.lineWidth = 1;
  c.stroke();

  // Dorsal fin along the back, then the eyes.
  c.beginPath();
  for (let i = 0; i <= 6; i++) {
    const p = at(0.36 + i * 0.055, 0);
    if (i) c.lineTo(p.x, p.y);
    else c.moveTo(p.x, p.y);
  }
  c.strokeStyle = rim;
  c.globalAlpha = 0.7;
  c.lineWidth = L * 0.018;
  c.lineCap = "round";
  c.stroke();
  c.globalAlpha = 1;
  c.fillStyle = isDark && coat.base === "ink" ? "#f4f7ff" : "#10141d";
  for (const s of [0.82, -0.82]) {
    const p = at(0.075, s);
    c.beginPath();
    c.arc(p.x, p.y, L * 0.0125, 0, Math.PI * 2);
    c.fill();
  }
};

export const KoiPond = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let nextRipple = 4000;
    const water = createWater();
    const pointer: Point = { x: -9999, y: -9999 };
    const food: Point = { x: 0, y: 0 };

    const measure = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      water.resize(w, h);
    };
    measure();

    const inside = (): Point => ({ x: rand(0.1, 0.9) * w, y: rand(0.12, 0.88) * h });
    const outside = (): Point => {
      const m = 260;
      return pick([
        { x: -m, y: rand(0, h) },
        { x: w + m, y: rand(0, h) },
        { x: rand(0, w), y: -m },
        { x: rand(0, w), y: h + m },
      ]);
    };

    const newSchool = (from: Point): School => {
      const target = inside();
      const angle = Math.atan2(target.y - from.y, target.x - from.x);
      const size = 3 + Math.floor(Math.random() * 5); // 3 to 7
      const length = w < 700 ? 62 : 92;
      const fish = Array.from({ length: size }, (_, i) => {
        // A loose staggered cluster, not a line.
        const d = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * length * rand(0.4, 0.6);
        const b = i * length * rand(0.35, 0.55);
        return newKoi(
          from.x - Math.cos(angle) * b - Math.sin(angle) * d,
          from.y - Math.sin(angle) * b + Math.cos(angle) * d,
          angle + rand(-0.25, 0.25),
          length * rand(0.74, 1.12)
        );
      });
      return { fish, target, stops: 2 + Math.floor(Math.random() * 3), wait: 0 };
    };

    const schools: School[] = [newSchool({ x: w * rand(0.15, 0.3), y: h * rand(0.45, 0.8) })];
    if (w >= 900) schools.push(newSchool({ x: w + 120, y: h * rand(0.1, 0.5) }));

    const swim = (s: School, ms: number) => {
      const dt = ms / (1000 / 60);
      if (s.wait > 0) {
        s.wait -= ms;
        if (s.wait <= 0) Object.assign(s, newSchool(outside()));
        return;
      }
      const n = s.fish.length;
      const cx = s.fish.reduce((a, k) => a + k.x, 0) / n;
      const cy = s.fish.reduce((a, k) => a + k.y, 0) / n;
      const leaving = s.stops <= 0;
      const excited = s.fish.some((k) => k.eat > 0 || k.calm > 0);
      const everyone = excited ? schools.flatMap((o) => (o.wait > 0 ? [] : o.fish)) : s.fish;
      if (!leaving && !excited && Math.hypot(s.target.x - cx, s.target.y - cy) < 130) {
        s.stops--;
        s.target = s.stops > 0 ? inside() : outside();
      }
      if (leaving && s.fish.every((k) => k.x < -150 || k.x > w + 150 || k.y < -150 || k.y > h + 150)) {
        s.wait = rand(2500, 7000);
        return;
      }

      for (const k of s.fish) {
        const L = k.length;
        if (k.notice > 0) k.notice -= ms;
        const rushing = k.eat > 0 && k.notice <= 0;
        const fx = food.x + k.slot.x * L - k.x;
        const fy = food.y + k.slot.y * L - k.y;
        const fd = Math.hypot(fx, fy) || 1;
        if (rushing && fd < L * 2) {
          k.eat -= ms;
          // Reached its place: weave on to another one instead of circling this one.
          if (fd < L * 0.5) k.slot = nearFood();
          if (k.eat <= 0) k.calm = DRIFT_APART;
        } else if (k.calm > 0) k.calm -= ms;
        // 1 while busy with the food, fading to 0 as it calms down and rejoins its group.
        const busy = rushing ? 1 : Math.max(0, k.calm / DRIFT_APART);
        const goal = Math.atan2(s.target.y - k.y, s.target.x - k.x);
        let x = Math.cos(goal) * 0.55 * (1 - busy);
        let y = Math.sin(goal) * 0.55 * (1 - busy);
        if (rushing) {
          x += (fx / fd) * 2.2;
          y += (fy / fd) * 2.2;
        } else if (busy > 0) {
          const away = Math.atan2(k.y - food.y, k.x - food.x);
          x += Math.cos(away) * busy;
          y += Math.sin(away) * busy;
        }
        // Stay together: only pull in a fish that has drifted off.
        const gap = Math.hypot(cx - k.x, cy - k.y);
        if (gap > L * 1.3) {
          x += ((cx - k.x) / gap) * 0.5 * (1 - busy);
          y += ((cy - k.y) / gap) * 0.5 * (1 - busy);
        }
        for (const o of everyone) {
          if (o === k) continue;
          const dx = k.x - o.x;
          const dy = k.y - o.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < L * 2.2 && busy < 0.5) {
            x += (Math.cos(o.angle) * 0.7) / n;
            y += (Math.sin(o.angle) * 0.7) / n;
          }
          if (d < L * 0.8) {
            const push = (1 - d / (L * 0.8)) * 1.7;
            x += (dx / d) * push;
            y += (dy / d) * push;
          }
        }
        k.drift += 0.008 * dt;
        const wander = k.angle + Math.sin(k.drift) * 0.9 + Math.sin(k.drift * 2.3) * 0.5;
        x += Math.cos(wander) * 0.5;
        y += Math.sin(wander) * 0.5;
        // Shy of the cursor.
        const px = k.x - pointer.x;
        const py = k.y - pointer.y;
        const pd = Math.hypot(px, py) || 1;
        const shy = pd < 130 ? (1 - pd / 130) * (1 - busy) : 0;
        x += (px / pd) * shy * 2;
        y += (py / pd) * shy * 2;

        const turn = turnTo(k.angle, Math.atan2(y, x));
        const agile = rushing ? 0.11 : 0.022;
        // A slow fish cannot turn on the spot: it needs about a third of its length.
        const limit = Math.min(agile, (k.speed * (L / 92)) / (L * 0.36));
        k.angle += Math.max(-limit, Math.min(limit, turn * agile * 1.6)) * dt;
        // Koi kick, then glide. Stragglers swim a little faster.
        // To food it bursts, and brakes on the way in.
        const cruise = (0.72 + 0.28 * Math.sin(k.drift * 1.7)) * k.pace * (1 + shy * 1.2) + (gap > L * 1.6 && !busy ? 0.35 : 0);
        const want = rushing ? Math.min(8, 1 + (fd / L) * 1.6) * k.pace : cruise;
        k.speed += (want - k.speed) * (rushing ? 0.1 : 0.03) * dt;
        const pxPerStep = k.speed * (L / 92);
        k.x += Math.cos(k.angle) * pxPerStep * dt;
        k.y += Math.sin(k.angle) * pxPerStep * dt;
        k.phase += (0.035 + k.speed * 0.06) * dt;

        // The body follows the head like a chain.
        const seg = L / (JOINTS - 1);
        k.spine[0] = { x: k.x, y: k.y };
        for (let i = 1; i < JOINTS; i++) {
          const a = k.spine[i - 1];
          const b = k.spine[i];
          const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          k.spine[i] = { x: a.x + ((b.x - a.x) / d) * seg, y: a.y + ((b.y - a.y) / d) * seg };
        }
      }
    };

    const step = (ms: number) => {
      schools.forEach((s) => swim(s, ms));
      // Now and then a fish breaks the surface.
      nextRipple -= ms;
      if (nextRipple <= 0) {
        nextRipple = rand(7000, 15000);
        const seen = schools.flatMap((s) => (s.wait > 0 ? [] : s.fish)).filter((k) => k.x > 0 && k.x < w && k.y > 0 && k.y < h);
        if (seen.length) {
          const k = pick(seen);
          water.touch(k.x, k.y, rand(0.45, 0.7) * (k.length / 92));
        }
      }
      water.step(ms);
    };

    const draw = () => {
      const isDark = document.documentElement.classList.contains("dark");
      c.clearRect(0, 0, w, h);
      for (const s of schools) if (s.wait <= 0) for (const k of s.fish) drawKoi(c, k, isDark, water.bend);
      water.draw(c, isDark);
    };

    const loop = (now: number) => {
      step(Math.min(now - last, 50));
      last = now;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) return draw();
      if (document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    // Settle the first groups into formation before anyone sees them.
    for (let i = 0; i < 90; i++) schools.forEach((s) => swim(s, 1000 / 60));
    start();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onClick = (e: MouseEvent) => {
      // Keyboard "clicks" on links have no position.
      if (reduce.matches || e.detail === 0) return;
      food.x = e.clientX;
      food.y = e.clientY;
      water.touch(food.x, food.y, 0.7);
      for (const s of schools) {
        if (s.wait > 0) Object.assign(s, newSchool(outside()));
        if (s.stops <= 0) Object.assign(s, { stops: 1, target: inside() });
        for (const k of s.fish) {
          // The splash reaches the near ones first.
          k.notice = rand(40, 260) + Math.hypot(k.x - food.x, k.y - food.y) * 0.35;
          k.eat = rand(1300, 3200);
          k.calm = 0;
          k.slot = nearFood();
        }
      }
    };
    const onLeave = () => (pointer.x = pointer.y = -9999);
    const sized = new ResizeObserver(() => {
      measure();
      draw();
    });
    sized.observe(canvas);
    const themed = new MutationObserver(draw);
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick);
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", start);
    reduce.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      sized.disconnect();
      themed.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", start);
      reduce.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pond" />;
};

export default KoiPond;
