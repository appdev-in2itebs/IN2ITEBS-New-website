"use client";

import { useCallback, useRef } from "react";
import { useLiveCanvas, type LiveScene } from "@/components/services-v1/live-canvas";

/**
 * The Where we stand hero (v1, December 2026): the register as a shape. Every capability is one of
 * the mark's half-square triangles, stacked two wide in a column per status: filled sand for
 * delivered, light blue for with a partner, half-lit for building, and an empty outline for ahead
 * of us. The columns are as tall as the register says, so the depth and the gaps are visible
 * before a line is read. A light passes across the filled cells; the outlines stay unlit.
 *
 * Decorative: the counts and meanings are in the legend below, as text.
 */

export type ShapeColumn = { status: "delivered" | "partner" | "building" | "ahead"; count: number; label: string };

const STYLE = {
  delivered: { fill: [236, 214, 170], alpha: 1, outline: false },
  partner: { fill: [148, 184, 208], alpha: 1, outline: false },
  building: { fill: [163, 203, 230], alpha: 0.42, outline: true },
  ahead: { fill: [148, 184, 208], alpha: 0, outline: true },
} as const;

function createShape(columns: ShapeColumn[]): LiveScene {
  let w = 0;
  let h = 0;
  let t = 0;
  const tilt = { x: 0, y: 0 };
  const maxRows = Math.max(...columns.map((c) => Math.ceil(c.count / 2)));

  return {
    resize(nw, nh) {
      w = nw;
      h = nh;
    },
    step(dt, _time, pointer) {
      t += dt / 1000;
      tilt.x = pointer.x;
      tilt.y = pointer.y;
    },
    draw(ctx) {
      const colGap = 0.55;
      const unitsW = columns.length * 2 + (columns.length - 1) * colGap;
      const unitsH = maxRows + 1.1;
      const cell = Math.min((w * 0.86) / unitsW, (h * 0.82) / unitsH);
      const x0 = (w - unitsW * cell) / 2;
      const base = (h + maxRows * cell) / 2 - cell * 0.3;
      const pad = cell * 0.09;
      const font = Math.max(11, Math.round(cell * 0.24));

      columns.forEach((col, ci) => {
        const style = STYLE[col.status];
        const cx = x0 + ci * (2 + colGap) * cell;
        // a column leans a pixel or two with the pointer: depth, not motion
        const lean = tilt.x * (ci - (columns.length - 1) / 2) * 1.5;
        for (let k = 0; k < col.count; k++) {
          const row = Math.floor(k / 2);
          const x = cx + (k % 2) * cell + lean;
          const y = base - (row + 1) * cell - tilt.y * row * 0.6;
          // the light: a band crossing the shape on the diagonal, every few seconds
          const sweep = ((t * 0.22) % 1.6) - 0.3;
          const pos = ((x - x0) / (unitsW * cell)) * 0.6 + (1 - (base - y) / (maxRows * cell)) * 0.4;
          const lit = Math.max(0, 1 - Math.abs(pos - sweep) / 0.12);
          const [r, g, b] = style.fill;
          ctx.beginPath();
          ctx.moveTo(x + pad, y + pad);
          ctx.lineTo(x + cell - pad, y + pad);
          ctx.lineTo(x + cell - pad, y + cell - pad);
          ctx.closePath();
          if (style.alpha > 0) {
            ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, style.alpha * (0.88 + 0.12 * lit) + lit * 0.12)})`;
            ctx.fill();
          }
          if (style.outline) {
            ctx.lineWidth = 1.25;
            ctx.strokeStyle = `rgba(${r},${g},${b},${col.status === "ahead" ? 0.55 : 0.8})`;
            ctx.stroke();
          }
          if (lit > 0 && style.alpha > 0.5) {
            ctx.fillStyle = `rgba(255,250,240,${lit * 0.28})`;
            ctx.fill();
          }
        }
        // the count and the status under each column
        ctx.fillStyle = "rgba(247,248,250,0.9)";
        ctx.font = `500 ${Math.round(font * 1.9)}px Newsreader, Georgia, serif`;
        ctx.textBaseline = "top";
        ctx.fillText(String(col.count), cx, base + cell * 0.25);
        ctx.fillStyle = "rgba(247,248,250,0.62)";
        ctx.font = `500 ${font}px "IBM Plex Sans", Arial, sans-serif`;
        ctx.fillText(col.label, cx, base + cell * 0.25 + font * 2.2);
      });

      // the baseline the columns stand on
      ctx.strokeStyle = "rgba(148,184,208,0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, base + 0.5);
      ctx.lineTo(x0 + unitsW * cell, base + 0.5);
      ctx.stroke();
    },
  };
}

export function RegisterShape({ columns }: { columns: ShapeColumn[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const create = useCallback(() => createShape(columns), [columns]);
  useLiveCanvas(ref, create);
  return <canvas ref={ref} className="sv-live-canvas as-shape" />;
}
