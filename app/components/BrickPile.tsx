import { useCallback, useEffect, useRef } from "react";
import type Matter from "matter-js";

// A toy-brick tower of the tools I use. It is server-rendered standing up, then tips over
// once the page opens. Click it to rebuild it and knock it down again.
type Kind = { name: string; body: string; stud: string; src?: string; scale: number };

const kinds: Record<string, Kind> = {
  claude: { name: "Claude Code", body: "#fbe3d8", stud: "#f0c6b4", src: "/bricks/claude-code.svg", scale: 0.68 },
  codex: { name: "Codex", body: "#ffffff", stud: "#c9c5f7", src: "/bricks/codex.svg", scale: 0.84 },
  cursor: { name: "Cursor", body: "#e9e9e6", stud: "#cfcfca", src: "/bricks/cursor.svg", scale: 0.6 },
  vscode: { name: "VS Code", body: "#d5ecfb", stud: "#b0d8f3", src: "/bricks/vscode.svg", scale: 0.6 },
  terminal: { name: "Terminal", body: "#2b3648", stud: "#1c2534", scale: 0.6 },
  ts: { name: "TypeScript", body: "#007acc", stud: "#0062a5", src: "/bricks/typescript.svg", scale: 0.74 },
  js: { name: "JavaScript", body: "#f0db4f", stud: "#d3bd2c", src: "/bricks/javascript.svg", scale: 0.74 },
  py: { name: "Python", body: "#ffedb0", stud: "#f2d77a", src: "/bricks/python.svg", scale: 0.64 },
};

// Bottom row first. The rows are staggered like a real brick wall, so the tower breaks up
// into a mound; straight columns would peel apart and leave one standing.
const rows = [
  ["ts", "claude", "py", "vscode", "terminal"],
  ["codex", "js", "cursor", "claude"],
  ["terminal", "vscode", "ts", "codex"],
  ["py", "claude", "js"],
  ["cursor", "ts"],
];

// x: brick widths from the middle of the stage. row: 0 is on the floor.
const tower = rows.flatMap((ids, row) => ids.map((id, c) => ({ id, row, x: c - (ids.length - 1) / 2 })));

const STEP = 1000 / 60;
const spread = (n: number) => (Math.random() - 0.5) * n;

const standing = (i: number) => {
  const { x, row } = tower[i];
  return `translate(calc(${x} * var(--b)), calc(${-row} * var(--b))) rotate(0rad)`;
};

export const BrickPile = () => {
  const stage = useRef<HTMLButtonElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const stop = useRef<() => void>(() => {});
  const lib = useRef<typeof Matter | null>(null);

  const stand = (animate: boolean) => {
    els.current.forEach((el, i) => {
      if (!el) return;
      el.style.transition = animate ? `transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 22}ms` : "none";
      el.style.transform = standing(i);
    });
  };

  const collapse = useCallback((still: boolean) => {
    const M = lib.current;
    const box = stage.current;
    if (!M || !box) return;
    stop.current();

    const b = els.current[0]?.offsetWidth ?? 52;
    const w = box.clientWidth;
    const engine = M.Engine.create({ enableSleeping: true });
    const wall = { isStatic: true, friction: 0.7 };
    M.Composite.add(engine.world, [
      M.Bodies.rectangle(0, 50, w * 3, 100, wall),
      M.Bodies.rectangle(-w / 2 - 50, -1000, 100, 2400, wall),
      M.Bodies.rectangle(w / 2 + 50, -1000, 100, 2400, wall),
    ]);

    // Neighbouring rows get knocked in opposite directions, and the sides are nudged back in.
    const bricks = tower.map(({ x, row }) => {
      const body = M.Bodies.rectangle(x * b, -(row + 0.5) * b, b, b, {
        chamfer: { radius: b * 0.12 },
        friction: 0.7,
        frictionStatic: 0.9,
        restitution: 0.12,
        density: 0.002,
      });
      const k = b / 52;
      M.Body.setVelocity(body, {
        x: ((row % 2 ? 1 : -1) * row * 0.3 + spread(9) - x * 0.8) * k,
        y: -Math.random() * 0.6 * row * k,
      });
      M.Body.setAngularVelocity(body, spread(0.5));
      return body;
    });
    M.Composite.add(engine.world, bricks);

    const paint = () =>
      bricks.forEach((body, i) => {
        const el = els.current[i];
        if (!el) return;
        el.style.transition = "none";
        el.style.transform = `translate(${body.position.x}px, ${body.position.y + b / 2}px) rotate(${body.angle}rad)`;
      });

    if (still) {
      for (let i = 0; i < 420; i++) M.Engine.update(engine, STEP);
      paint();
      stop.current = () => M.Engine.clear(engine);
      return;
    }

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let steps = 0;
    const frame = (now: number) => {
      acc += Math.min(now - last, 60);
      last = now;
      while (acc >= STEP) {
        M.Engine.update(engine, STEP);
        acc -= STEP;
        steps++;
      }
      paint();
      // Settled: stop drawing, so the page costs nothing after the fall.
      if (steps < 900 && !bricks.every((x) => x.isSleeping)) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    stop.current = () => {
      cancelAnimationFrame(raf);
      M.Engine.clear(engine);
    };
  }, []);

  useEffect(() => {
    let timer = 0;
    let gone = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("matter-js").then((m) => {
      if (gone) return;
      lib.current = ((m as { default?: typeof Matter }).default ?? m) as typeof Matter;
      timer = window.setTimeout(() => collapse(reduce), reduce ? 0 : 750);
    });

    // A new width means new walls, so settle a fresh pile without replaying the fall.
    let width = stage.current?.clientWidth ?? 0;
    const onResize = () => {
      const next = stage.current?.clientWidth ?? 0;
      if (next === width) return;
      width = next;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => collapse(true), 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      gone = true;
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      stop.current();
    };
  }, [collapse]);

  const replay = useRef(0);
  const rebuild = () => {
    if (!lib.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(replay.current);
    stop.current();
    stand(!reduce);
    replay.current = window.setTimeout(() => collapse(reduce), reduce ? 0 : 1150);
  };
  useEffect(() => () => window.clearTimeout(replay.current), []);

  return (
    <button
      ref={stage}
      type="button"
      onClick={rebuild}
      aria-label={`A pile of toy bricks with the tools I use: ${Object.values(kinds).map((k) => k.name).join(", ")}. Click to rebuild the tower and knock it down.`}
      className="brick-stage relative block w-full cursor-pointer"
    >
      {tower.map(({ id }, i) => {
        const k = kinds[id];
        return (
          <span
            key={i}
            ref={(el) => (els.current[i] = el)}
            title={k.name}
            className="brick"
            style={
              {
                "--body": k.body,
                "--stud": k.stud,
                transform: standing(i),
              } as React.CSSProperties
            }
          >
            <span className="brick-face">
              {k.src ? (
                <img src={k.src} alt="" draggable={false} style={{ width: `${k.scale * 100}%`, height: `${k.scale * 100}%` }} />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: "60%", height: "60%" }}>
                  <path d="m5 7 5 5-5 5" />
                  <path d="M13 17h6" stroke="#e5e7eb" />
                </svg>
              )}
            </span>
          </span>
        );
      })}
    </button>
  );
};

export default BrickPile;
