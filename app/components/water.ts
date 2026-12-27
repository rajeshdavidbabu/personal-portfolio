// A small water surface: a height grid stepped with the wave equation, so ripples spread,
// overlap and fade like real ones. It is lit from the top left and bends what lies under it.
// Rings die out within a hand's width. Only the moving patch is computed, and calm water costs nothing.

const CELL = 4; // css px per grid cell
const SPEED = 0.2; // wave speed squared, in cells per step
const FADE = 0.955; // how much of the motion survives each step
const RIM = 14; // cells near the edge that soak waves up, so nothing bounces off the screen

type Drop = { x: number; y: number; t: number; power: number };

export const createWater = () => {
  let cols = 0;
  let rows = 0;
  let now = new Float32Array(0);
  let before = new Float32Array(0);
  let keep = new Float32Array(0);
  let drops: Drop[] = [];
  let calm = true;
  let owed = 0;
  // The patch of cells in motion.
  let box = { x0: 0, y0: 0, x1: 0, y1: 0 };
  let pixels: ImageData | null = null;
  const sheet = document.createElement("canvas");
  const pen = sheet.getContext("2d");

  const resize = (w: number, h: number) => {
    const c = Math.ceil(w / CELL) + 2;
    const r = Math.ceil(h / CELL) + 2;
    if (!pen || (c === cols && r === rows)) return;
    cols = c;
    rows = r;
    now = new Float32Array(c * r);
    before = new Float32Array(c * r);
    keep = new Float32Array(c * r);
    for (let y = 0; y < r; y++)
      for (let x = 0; x < c; x++) {
        const edge = Math.min(x, y, c - 1 - x, r - 1 - y, RIM) / RIM;
        keep[y * c + x] = FADE * (0.8 + 0.2 * edge);
      }
    sheet.width = c;
    sheet.height = r;
    pixels = pen.createImageData(c, r);
    drops = [];
    calm = true;
  };

  // Something touches the surface: it bobs a few times, and each bob sends out a ring.
  const touch = (x: number, y: number, power = 1) => {
    const d = { x: x / CELL, y: y / CELL, t: 0, power };
    const near = { x0: Math.floor(d.x) - 7, y0: Math.floor(d.y) - 7, x1: Math.ceil(d.x) + 7, y1: Math.ceil(d.y) + 7 };
    box = calm
      ? near
      : {
          x0: Math.min(box.x0, near.x0),
          y0: Math.min(box.y0, near.y0),
          x1: Math.max(box.x1, near.x1),
          y1: Math.max(box.y1, near.y1),
        };
    drops.push(d);
    calm = false;
  };

  const tick = () => {
    for (const d of drops) {
      const push = Math.sin((d.t / 15) * Math.PI * 2) * Math.exp(-d.t / 17) * 0.34 * d.power;
      const cx = Math.round(d.x);
      const cy = Math.round(d.y);
      for (let y = Math.max(1, cy - 5); y <= Math.min(rows - 2, cy + 5); y++)
        for (let x = Math.max(1, cx - 5); x <= Math.min(cols - 2, cx + 5); x++) {
          const q = (x - d.x) ** 2 + (y - d.y) ** 2;
          now[y * cols + x] += push * Math.exp(-q / 4.5);
        }
      d.t++;
    }
    drops = drops.filter((d) => d.t < 70);

    // A wave moves less than one cell per step, so growing the patch by one keeps up with it.
    box = {
      x0: Math.max(1, box.x0 - 1),
      y0: Math.max(1, box.y0 - 1),
      x1: Math.min(cols - 2, box.x1 + 1),
      y1: Math.min(rows - 2, box.y1 + 1),
    };
    let peak = 0;
    for (let y = box.y0; y <= box.y1; y++) {
      for (let i = y * cols + box.x0, end = y * cols + box.x1; i <= end; i++) {
        const h = now[i];
        // Nine-point spread keeps the rings round instead of square.
        const spread =
          (now[i - 1] + now[i + 1] + now[i - cols] + now[i + cols]) * 4 +
          now[i - cols - 1] + now[i - cols + 1] + now[i + cols - 1] + now[i + cols + 1] -
          20 * h;
        const next = h + (h - before[i]) * keep[i] + (spread / 6) * SPEED;
        before[i] = next * (0.985 + 0.015 * keep[i]);
        const a = next < 0 ? -next : next;
        if (a > peak) peak = a;
      }
    }
    [now, before] = [before, now];
    if (!drops.length && peak < 0.003) {
      now.fill(0);
      before.fill(0);
      calm = true;
    }
  };

  const step = (ms: number) => {
    if (calm) return;
    owed = Math.min(owed + ms, 50);
    while (owed >= 1000 / 60 - 0.5) {
      tick();
      owed -= 1000 / 60;
    }
  };

  // How far a point under the surface appears to shift, from the slope of the water above it.
  const bend = <P extends { x: number; y: number }>(p: P): P => {
    if (calm) return p;
    const x = Math.round(p.x / CELL);
    const y = Math.round(p.y / CELL);
    if (x < 1 || y < 1 || x >= cols - 1 || y >= rows - 1) return p;
    const i = y * cols + x;
    const cap = (v: number) => Math.max(-5, Math.min(5, v * 26));
    return { ...p, x: p.x + cap(now[i + 1] - now[i - 1]), y: p.y + cap(now[i + cols] - now[i - cols]) };
  };

  const draw = (c: CanvasRenderingContext2D, isDark: boolean) => {
    if (calm || !pixels || !pen) return;
    const px = pixels.data;
    const lit = isDark ? [196, 219, 255] : [255, 255, 255];
    const shade = isDark ? [2, 6, 18] : [46, 98, 134];
    const litMax = isDark ? 92 : 190;
    const shadeMax = isDark ? 100 : 84;
    const { x0, y0, x1, y1 } = box;
    if (x1 <= x0 || y1 <= y0) return;
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const i = y * cols + x;
        const slope = (now[i + 1] - now[i - 1]) * 0.6 + (now[i + cols] - now[i - cols]) * 0.8;
        const s = slope < 0 ? -slope : slope;
        // Soft shoulder: small waves still read, big ones do not burn out.
        const k = s / (s + 0.13);
        const tone = slope > 0 ? lit : shade;
        const o = i * 4;
        px[o] = tone[0];
        px[o + 1] = tone[1];
        px[o + 2] = tone[2];
        px[o + 3] = s < 0.0015 ? 0 : k * (slope > 0 ? litMax : shadeMax);
      }
    const w = x1 - x0 + 1;
    const h = y1 - y0 + 1;
    pen.putImageData(pixels, 0, 0, x0, y0, w, h);
    c.save();
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.drawImage(sheet, x0, y0, w, h, (x0 - 0.5) * CELL, (y0 - 0.5) * CELL, w * CELL, h * CELL);
    c.restore();
  };

  return { resize, touch, step, bend, draw };
};

export type Water = ReturnType<typeof createWater>;
