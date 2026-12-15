"use client";

import { useCallback, useRef } from "react";
import { useLiveCanvas, type LiveScene } from "@/components/services-v1/live-canvas";

/**
 * The Credentials hero (v1, December 2026): a seal. Concentric rings of the mark's own
 * half-square triangle, turning slowly in alternate directions around the mark at the centre,
 * like the engraved rosette on a certificate. A light passes round each ring so it reads as
 * engraved rather than printed.
 *
 * Decorative (the figure is aria-hidden). Runs on the shared live-canvas loop: stops off screen
 * and in background tabs, one settled frame under reduced motion.
 */

const RINGS: { r: number; size: number; rgb: [number, number, number]; speed: number }[] = [
  { r: 0.36, size: 0.034, rgb: [236, 214, 170], speed: 0.05 },
  { r: 0.45, size: 0.03, rgb: [148, 184, 208], speed: -0.035 },
  { r: 0.535, size: 0.034, rgb: [163, 203, 230], speed: 0.028 },
  { r: 0.62, size: 0.03, rgb: [92, 140, 186], speed: -0.022 },
  { r: 0.705, size: 0.036, rgb: [148, 184, 208], speed: 0.018 },
  { r: 0.79, size: 0.03, rgb: [236, 214, 170], speed: -0.015 },
  { r: 0.875, size: 0.034, rgb: [163, 203, 230], speed: 0.012 },
  { r: 0.955, size: 0.026, rgb: [92, 140, 186], speed: -0.01 },
];

const QUAD: [number, number, number][] = [
  [148, 184, 208],
  [92, 140, 186],
  [163, 203, 230],
  [236, 214, 170],
];

function createSeal(): LiveScene {
  let w = 0;
  let h = 0;
  let R = 0;
  let t = 0;
  const px = { x: 0, y: 0 };
  const rings = RINGS.map((ring, k) => {
    // count from the circumference so the spacing reads even from the inner ring to the outer
    const count = Math.round((2 * Math.PI * ring.r) / (ring.size * 1.9));
    return { ...ring, count, phase: k * 0.37 };
  });

  const tri = (ctx: CanvasRenderingContext2D, x: number, y: number, s: number, a: number) => {
    // a half-square triangle, right angle at the top right in its own frame, turned by a
    const c = Math.cos(a);
    const n = Math.sin(a);
    const pts: [number, number][] = [
      [-s / 2, -s / 2],
      [s / 2, -s / 2],
      [s / 2, s / 2],
    ];
    ctx.beginPath();
    pts.forEach(([u, v], i) => {
      const X = x + u * c - v * n;
      const Y = y + u * n + v * c;
      if (i) ctx.lineTo(X, Y);
      else ctx.moveTo(X, Y);
    });
    ctx.closePath();
    ctx.fill();
  };

  return {
    resize(nw, nh) {
      w = nw;
      h = nh;
      R = Math.min(w, h) * 0.48;
    },
    step(dt, _time, pointer) {
      t += dt / 1000;
      px.x = pointer.x;
      px.y = pointer.y;
    },
    draw(ctx) {
      const cx = w / 2;
      const cy = h / 2;

      // the hairline frame of the seal
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(148,184,208,0.22)";
      for (const r of [0.3, 1.0]) {
        ctx.beginPath();
        ctx.arc(cx, cy, R * r, 0, Math.PI * 2);
        ctx.stroke();
      }

      rings.forEach((ring, k) => {
        // deeper rings drift a little further with the pointer: a sense of relief, not movement
        const depth = 1 - k / rings.length;
        const ox = px.x * 6 * (1 - depth);
        const oy = px.y * 6 * (1 - depth);
        const turn = ring.phase + t * ring.speed;
        const r = ring.r * R;
        const s = ring.size * R;
        const [cr, cg, cb] = ring.rgb;
        for (let i = 0; i < ring.count; i++) {
          const a = turn + (i / ring.count) * Math.PI * 2;
          // a light travelling round the ring, opposite to its turn
          const light = 0.5 + 0.5 * Math.cos(a - t * 0.6 * Math.sign(-ring.speed) * 1 - k);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.32 + 0.6 * light * light})`;
          // point the right angle outward, so each ring reads as a band of teeth
          tri(ctx, cx + ox + Math.cos(a) * r, cy + oy + Math.sin(a) * r, s, a + Math.PI / 4);
        }
      });

      // the mark at the centre: 2x2 cells, each a half-square triangle with its right angle top right
      const m = R * 0.34;
      const cell = m / 2;
      const gap = cell * 0.06;
      for (let q = 0; q < 4; q++) {
        const x0 = cx - m / 2 + (q % 2) * cell;
        const y0 = cy - m / 2 + Math.floor(q / 2) * cell;
        const [cr, cg, cb] = QUAD[q];
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.beginPath();
        ctx.moveTo(x0 + gap, y0 + gap);
        ctx.lineTo(x0 + cell - gap, y0 + gap);
        ctx.lineTo(x0 + cell - gap, y0 + cell - gap);
        ctx.closePath();
        ctx.fill();
      }
    },
  };
}

export function SealField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const create = useCallback(() => createSeal(), []);
  useLiveCanvas(ref, create);
  return <canvas ref={ref} className="sv-live-canvas as-seal" />;
}
