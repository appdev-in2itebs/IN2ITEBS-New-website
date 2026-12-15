"use client";

import { useEffect, useRef } from "react";

/**
 * The About hero (v1, December 2026): the In2IT EBS mark, assembled from a few hundred small
 * half-square triangles cut from its own geometry.
 *
 * The mark is a 2x2 grid; each cell holds one half-square triangle with its right angle at the top
 * right. Here every cell is cut into a finer grid: cells on the diagonal give one small triangle,
 * cells inside give two, so the assembled mark is solid with a hairline seam between pieces. The
 * pieces drift in and lock into place once on load, then follow the pointer by a few pixels at
 * different depths, and loosen again as the hero scrolls away.
 *
 * Quadrant tints follow the pillar coding of the brand-device study: Advisory top left, Enterprise
 * Platforms top right, Digital, Data & AI bottom left, and the client in sand, bottom right.
 *
 * Canvas 2D, a single loop that stops off screen and in background tabs; one settled frame under
 * reduced motion. Decorative: the figure is aria-hidden.
 */

type Piece = {
  /** triangle vertices relative to the piece's centre, in mark units (0..1) */
  v: [number, number][];
  cx: number;
  cy: number;
  /** scatter offset, rotation and depth */
  sx: number;
  sy: number;
  rot: number;
  depth: number;
  delay: number;
  rgb: [number, number, number];
  shade: number;
};

const QUAD: [number, number, number][] = [
  [148, 184, 208], // top left: Advisory, Light Blue
  [92, 140, 186], // top right: Enterprise Platforms, a lifted Accent Blue so it reads on the navy
  [163, 203, 230], // bottom left: Digital, Data & AI, Pale Blue
  [236, 214, 170], // bottom right: the client, sand
];

function rand(seed: number) {
  // small deterministic PRNG so server and every visit draw the same scatter
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildPieces(k: number): Piece[] {
  const r = rand(20161);
  const pieces: Piece[] = [];
  const cell = 0.5 / k;
  for (let by = 0; by < 2; by++) {
    for (let bx = 0; bx < 2; bx++) {
      const q = by * 2 + bx;
      for (let j = 0; j < k; j++) {
        for (let i = j; i < k; i++) {
          const x0 = bx * 0.5 + i * cell;
          const y0 = by * 0.5 + j * cell;
          const tris: [number, number][][] = [
            [
              [x0, y0],
              [x0 + cell, y0],
              [x0 + cell, y0 + cell],
            ],
          ];
          if (i > j)
            tris.push([
              [x0, y0],
              [x0 + cell, y0 + cell],
              [x0, y0 + cell],
            ]);
          for (const t of tris) {
            const cx = (t[0][0] + t[1][0] + t[2][0]) / 3;
            const cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
            const ang = Math.atan2(cy - 0.5, cx - 0.5) + (r() - 0.5) * 1.4;
            const dist = 0.35 + r() * 0.75;
            // pieces near each big triangle's hypotenuse land last, so the cut forms at the end
            const local = (i - j) / k;
            pieces.push({
              v: t.map(([x, y]) => [x - cx, y - cy] as [number, number]),
              cx,
              cy,
              sx: Math.cos(ang) * dist,
              sy: Math.sin(ang) * dist,
              rot: (r() - 0.5) * Math.PI * 1.6,
              depth: r(),
              delay: 0.12 + (1 - local) * 0.5 + q * 0.06 + r() * 0.35,
              rgb: QUAD[q],
              shade: 0.9 + r() * 0.1,
            });
          }
        }
      }
    }
  }
  return pieces;
}

const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function MarkField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pieces = buildPieces(9);
    const hero = canvas.closest("section");

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw(reduce ? 99 : clock);
    };

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    // the pointer in canvas pixels, eased, for the local lift
    const local = { x: 0, y: 0, tx: 0, ty: 0, on: false };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
      const rect = canvas.getBoundingClientRect();
      local.tx = e.clientX - rect.left;
      local.ty = e.clientY - rect.top;
      const inside = local.tx > -40 && local.ty > -40 && local.tx < rect.width + 40 && local.ty < rect.height + 40;
      if (inside && !local.on) {
        local.x = local.tx;
        local.y = local.ty;
      }
      local.on = inside;
    };

    let clock = 0;
    function draw(t: number) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const size = Math.min(w, h) * 0.76;
      const ox = (w - size) / 2;
      const oy = (h - size) / 2;
      // how far the hero has scrolled away: the pieces loosen as it leaves
      let leave = 0;
      if (hero && !reduce) {
        const rect = hero.getBoundingClientRect();
        leave = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.85)));
      }
      const loosen = leave * leave * 0.55;
      // a slow light that crosses the mark on the diagonal every few seconds, after it settles
      const sweep = ((t - 3.2) % 6.5) / 6.5;
      for (const p of pieces) {
        const a = reduce ? 1 : expoOut(Math.max(0, (t - p.delay) / 1.5));
        const out = 1 - a + loosen * (0.4 + p.depth);
        // the pointer moves the mark as one piece once it is home, so no seam ever opens
        const drift = 6 + Math.min(1, out) * p.depth * 10;
        const px = ox + (p.cx + p.sx * out) * size + pointer.x * drift;
        const py = oy + (p.cy + p.sy * out) * size + pointer.y * drift;
        const rot = p.rot * out;
        const scale = 1 - Math.min(1, out) * 0.55;
        const alpha = Math.min(1, a * 1.4) * (1 - leave * 0.7);
        if (alpha <= 0.01) continue;
        let light = p.shade;
        if (t > 3.2 && !reduce) {
          const d = (p.cx + p.cy) / 2 - sweep * 1.6 + 0.3;
          light += Math.max(0, 0.18 - Math.abs(d) * 0.9);
        }
        // near the pointer the pieces catch the light, as if the surface turned towards it
        if (local.on) {
          const dx = px - local.x;
          const dy = py - local.y;
          const d = Math.hypot(dx, dy);
          const reach = size * 0.22;
          if (d < reach) {
            const f = (1 - d / reach) ** 2;
            light += f * 0.2 * (0.6 + p.depth * 0.4);
          }
        }
        const [r, g, b] = p.rgb;
        const tone = (c: number) => Math.round(Math.min(255, c * light + (light > 1 ? (light - 1) * 160 : 0)));
        ctx.fillStyle = `rgba(${tone(r)},${tone(g)},${tone(b)},${alpha})`;
        const c = Math.cos(rot) * scale * size;
        const s = Math.sin(rot) * scale * size;
        ctx.beginPath();
        for (let n = 0; n < 3; n++) {
          const [vx, vy] = p.v[n];
          const x = px + vx * c - vy * s;
          const y = py + vx * s + vy * c;
          if (n === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        // once a piece is home, a hairline in its own colour closes the antialiasing seam
        if (out < 0.02) {
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduce) return () => ro.disconnect();

    const hover = window.matchMedia("(hover: hover)").matches;
    if (hover) window.addEventListener("pointermove", onPointer, { passive: true });

    let raf = 0;
    let last = 0;
    let visible = true;
    const frame = (now: number) => {
      const dt = last ? Math.min(48, now - last) : 16;
      last = now;
      clock += dt / 1000;
      const k = Math.min(1, dt / 500);
      pointer.x += (target.x - pointer.x) * k;
      pointer.y += (target.y - pointer.y) * k;
      const kl = Math.min(1, dt / 120);
      local.x += (local.tx - local.x) * kl;
      local.y += (local.ty - local.y) * kl;
      draw(clock);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (hover) window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="sv-live-canvas av-mark" />;
}
