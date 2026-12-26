"use client";

import { useRef } from "react";
import { camera, glowSprite, useLiveCanvas, type LiveScene, type V3 } from "@/components/services-v1/live-canvas";

/**
 * The Enterprise Systems hero visual (December 2026): a live platform core.
 *
 * Three platform layers stand one above the other, each a slab of module tiles. Data arrives at
 * the edges, runs across a layer from module to module, and climbs to the layer above; the top
 * layer carries the logo mark (four half-square triangles, right angle top-right), which lights up
 * as data reaches it. Same drawing engine and palette as the Digital, Data & AI hero.
 *
 * Kept calm (owner, 26 Dec 2026: "reduce the number of photons ... a bit jarring"): about nine
 * points of light travel at once, a third of what there was, a little slower, and a tile warms up
 * and fades where it used to flash.
 *
 * Decorative only (the figure around it is aria-hidden).
 */

/** `act` is the light a tile shows; it follows `lit`, which data sets on arrival and which fades. */
type Tile = { c: V3; lit: number; act: number; logo: boolean };
type Pulse = { pts: V3[]; at: number[]; d: number; speed: number; marks: { d: number; tile: Tile }[]; next: number };

const LEVELS = [-1.1, 0, 1.1];
const HALF = 1.1;
const N = 4;
const STEP = (2 * HALF) / N;
const THICK = 0.07;
const pos = (k: number) => -HALF + STEP * (k + 0.5);
const isLogo = (i: number, j: number) => (i === 1 || i === 2) && (j === 1 || j === 2);
// Where data climbs from one layer to the next: the corners of the lowest layer, and straight up
// into the four cells of the logo mark from the middle one.
const RISERS: [number, number][][] = [
  [
    [0, 0],
    [3, 3],
    [0, 3],
    [3, 0],
  ],
  [
    [1, 1],
    [2, 2],
    [1, 2],
    [2, 1],
  ],
];

const BASE_YAW = 0.42;
const BASE_PITCH = -0.64;

/** A new route sets off this often (ms), and never more than MAX_ROUTES at once. */
const ROUTE_EVERY = 1150;
const MAX_ROUTES = 10;

const dist = (a: V3, b: V3) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

function createCoreScene(): LiveScene {
  const { cam, project, fit } = camera(8);
  const blue = glowSprite("110,176,255");
  const pale = glowSprite("190,224,250");

  const tiles: Tile[][][] = LEVELS.map((y, level) =>
    Array.from({ length: N }, (_, i) =>
      Array.from({ length: N }, (_, j) => ({
        c: { x: pos(i), y, z: pos(j) },
        lit: 0,
        act: 0,
        logo: level === 2 && isLogo(i, j),
      })),
    ),
  );
  const pulses: Pulse[] = [];

  // A route: in from beyond an edge, across the layer tile by tile, up through a riser, and on
  // until it reaches a cell of the logo mark.
  const spawn = () => {
    const r = Math.random();
    let level = r < 0.55 ? 0 : r < 0.85 ? 1 : 2;
    const side = Math.floor(Math.random() * 4);
    const k = Math.floor(Math.random() * N);
    let [i, j] = side === 0 ? [0, k] : side === 1 ? [N - 1, k] : side === 2 ? [k, 0] : [k, N - 1];
    const out = 0.95;
    const t0 = tiles[level][i][j].c;
    const from = {
      x: t0.x + (side === 0 ? -out : side === 1 ? out : 0),
      y: t0.y,
      z: t0.z + (side === 2 ? -out : side === 3 ? out : 0),
    };
    const p: Pulse = { pts: [from], at: [0], d: 0, speed: 0.0011 + Math.random() * 0.0005, marks: [], next: 0 };
    const visit = (tile: Tile) => {
      const last = p.pts[p.pts.length - 1];
      const total = p.at[p.at.length - 1] + dist(last, tile.c);
      p.pts.push(tile.c);
      p.at.push(total);
      p.marks.push({ d: total, tile });
    };
    const walk = (ti: number, tj: number) => {
      const iFirst = Math.random() < 0.5;
      const moveI = () => {
        while (i !== ti) {
          i += Math.sign(ti - i);
          visit(tiles[level][i][j]);
        }
      };
      const moveJ = () => {
        while (j !== tj) {
          j += Math.sign(tj - j);
          visit(tiles[level][i][j]);
        }
      };
      if (iFirst) {
        moveI();
        moveJ();
      } else {
        moveJ();
        moveI();
      }
    };
    visit(tiles[level][i][j]);
    while (level < 2) {
      const [ri, rj] = RISERS[level][Math.floor(Math.random() * 4)];
      walk(ri, rj);
      level += 1;
      visit(tiles[level][i][j]);
    }
    if (!isLogo(i, j)) walk(1 + Math.floor(Math.random() * 2), 1 + Math.floor(Math.random() * 2));
    pulses.push(p);
    return p;
  };
  // Routes already on their way, so the first frame is as busy as any other.
  for (let n = 0; n < 9; n++) {
    const p = spawn();
    p.d = Math.random() * p.at[p.at.length - 1];
    while (p.next < p.marks.length && p.marks[p.next].d <= p.d) p.next++;
  }

  const pointAt = (p: Pulse, d: number): V3 => {
    let s = 1;
    while (s < p.at.length - 1 && p.at[s] < d) s++;
    const a = p.pts[s - 1];
    const b = p.pts[s];
    const span = p.at[s] - p.at[s - 1] || 1;
    const t = Math.max(0, Math.min(1, (d - p.at[s - 1]) / span));
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t };
  };

  const corners = LEVELS.flatMap((y) => [
    { x: -HALF, y, z: -HALF },
    { x: HALF, y, z: -HALF },
    { x: HALF, y, z: HALF },
    { x: -HALF, y, z: HALF },
    { x: -HALF, y: y - THICK, z: -HALF },
    { x: HALF, y: y - THICK, z: -HALF },
  ]);

  let since = 0;
  let w = 0;
  let h = 0;

  const path = (ctx: CanvasRenderingContext2D, pts: V3[]) => {
    const q = pts.map(project);
    ctx.beginPath();
    q.forEach((v, n) => (n ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)));
    ctx.closePath();
    return q;
  };

  return {
    resize(width, height) {
      w = width;
      h = height;
      const [yaw, pitch] = [cam.yaw, cam.pitch];
      cam.yaw = BASE_YAW;
      cam.pitch = BASE_PITCH;
      fit(corners, w, h, 0.84);
      cam.yaw = yaw;
      cam.pitch = pitch;
    },

    step(dt, time, pointer) {
      cam.yaw = BASE_YAW + Math.sin(time / 5600) * 0.09 + pointer.x * 0.1;
      cam.pitch = BASE_PITCH + Math.sin(time / 7200) * 0.035 + pointer.y * 0.05;

      since += dt;
      while (since > ROUTE_EVERY) {
        since -= ROUTE_EVERY;
        if (pulses.length < MAX_ROUTES) spawn();
      }
      for (let n = pulses.length - 1; n >= 0; n--) {
        const p = pulses[n];
        p.d += dt * p.speed;
        while (p.next < p.marks.length && p.marks[p.next].d <= p.d) {
          p.marks[p.next].tile.lit = 1;
          p.next++;
        }
        if (p.d >= p.at[p.at.length - 1]) pulses.splice(n, 1);
      }
      const rise = 1 - Math.exp(-dt / 240);
      const fade = Math.exp(-dt / 700);
      const linger = Math.exp(-dt / 2200);
      for (const layer of tiles)
        for (const row of layer)
          for (const t of row) {
            t.act += (t.lit - t.act) * rise;
            t.lit *= t.logo ? linger : fade;
          }
    },

    draw(ctx) {
      ctx.lineJoin = "round";
      const half = (STEP * 0.88) / 2;

      LEVELS.forEach((y, level) => {
        const top = level === 2;
        const centre = project({ x: 0, y, z: 0 }).z;

        // The slab's edges: only the sides that face the camera.
        const sides: V3[][] = [
          [
            { x: -HALF, y, z: -HALF },
            { x: HALF, y, z: -HALF },
            { x: HALF, y: y - THICK, z: -HALF },
            { x: -HALF, y: y - THICK, z: -HALF },
          ],
          [
            { x: HALF, y, z: -HALF },
            { x: HALF, y, z: HALF },
            { x: HALF, y: y - THICK, z: HALF },
            { x: HALF, y: y - THICK, z: -HALF },
          ],
          [
            { x: HALF, y, z: HALF },
            { x: -HALF, y, z: HALF },
            { x: -HALF, y: y - THICK, z: HALF },
            { x: HALF, y: y - THICK, z: HALF },
          ],
          [
            { x: -HALF, y, z: HALF },
            { x: -HALF, y, z: -HALF },
            { x: -HALF, y: y - THICK, z: -HALF },
            { x: -HALF, y: y - THICK, z: HALF },
          ],
        ];
        for (const s of sides) {
          const mid = { x: (s[0].x + s[1].x) / 2, y, z: (s[0].z + s[1].z) / 2 };
          if (project(mid).z > centre) continue;
          path(ctx, s);
          ctx.fillStyle = top ? "rgba(40, 92, 160, 0.6)" : "rgba(28, 68, 132, 0.55)";
          ctx.fill();
          ctx.strokeStyle = "rgba(163, 203, 230, 0.22)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // The slab's face, with brighter corner ticks.
        const c = path(ctx, [
          { x: -HALF, y, z: HALF },
          { x: HALF, y, z: HALF },
          { x: HALF, y, z: -HALF },
          { x: -HALF, y, z: -HALF },
        ]);
        ctx.fillStyle = top ? "rgba(26, 64, 128, 0.62)" : "rgba(20, 52, 110, 0.55)";
        ctx.fill();
        ctx.strokeStyle = top ? "rgba(190, 224, 250, 0.5)" : "rgba(163, 203, 230, 0.28)";
        ctx.lineWidth = top ? 1.2 : 1;
        ctx.stroke();
        ctx.strokeStyle = "rgba(190, 224, 250, 0.6)";
        ctx.lineWidth = 1.4;
        for (let n = 0; n < 4; n++) {
          const a = c[n];
          const b1 = c[(n + 1) % 4];
          const b2 = c[(n + 3) % 4];
          ctx.beginPath();
          ctx.moveTo(a.x + (b1.x - a.x) * 0.08, a.y + (b1.y - a.y) * 0.08);
          ctx.lineTo(a.x, a.y);
          ctx.lineTo(a.x + (b2.x - a.x) * 0.08, a.y + (b2.y - a.y) * 0.08);
          ctx.stroke();
        }

        // Module tiles, and on the top layer the logo mark.
        for (const row of tiles[level]) {
          for (const t of row) {
            const { x, z } = t.c;
            if (t.logo) {
              // Right angle top-right: the far edge reads as the top, +x as the right.
              path(ctx, [
                { x: x - half, y: y + 0.012, z: z + half },
                { x: x + half, y: y + 0.012, z: z + half },
                { x: x + half, y: y + 0.012, z: z - half },
              ]);
              ctx.fillStyle = `rgba(148, 184, 208, ${0.24 + t.act * 0.62})`;
              ctx.fill();
              ctx.strokeStyle = `rgba(210, 232, 250, ${0.5 + t.act * 0.45})`;
              ctx.lineWidth = 1.2;
              ctx.stroke();
              continue;
            }
            const s = half * 0.82;
            path(ctx, [
              { x: x - s, y: y + 0.005, z: z + s },
              { x: x + s, y: y + 0.005, z: z + s },
              { x: x + s, y: y + 0.005, z: z - s },
              { x: x - s, y: y + 0.005, z: z - s },
            ]);
            ctx.fillStyle = `rgba(110, 176, 255, ${0.04 + t.act * 0.3})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(163, 203, 230, ${0.16 + t.act * 0.55})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Risers to the layer above, drawn before it so it sits over them.
        if (level < 2) {
          ctx.strokeStyle = "rgba(148, 184, 208, 0.2)";
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          for (const [i, j] of RISERS[level]) {
            const a = project(tiles[level][i][j].c);
            const b = project({ ...tiles[level + 1][i][j].c, y: LEVELS[level + 1] - THICK });
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Light belongs to its layer, so the layer above passes over it.
        ctx.globalCompositeOperation = "lighter";
        for (const row of tiles[level]) {
          for (const t of row) {
            if (t.act < 0.02) continue;
            const q = project(t.c);
            const r = (t.logo ? 56 : 20) * q.s * (0.55 + t.act * 0.6);
            ctx.globalAlpha = t.act * (t.logo ? 0.55 : 0.5);
            ctx.drawImage(blue, q.x - r, q.y - r, r * 2, r * 2);
          }
        }
        // Data: a bright head and a fading tail that follows the route round its corners.
        for (const p of pulses) {
          const at = pointAt(p, p.d);
          const on = at.y >= LEVELS[2] - 0.001 ? 2 : at.y >= LEVELS[1] - 0.001 ? 1 : 0;
          if (on !== level) continue;
          const fade = Math.min(1, p.d / 0.5);
          const tail = 0.32;
          let prev = project(pointAt(p, Math.max(0, p.d - tail)));
          for (let n = 1; n <= 6; n++) {
            const q = project(pointAt(p, Math.max(0, p.d - tail + (tail * n) / 6)));
            ctx.globalAlpha = fade * (n / 6) * 0.9;
            ctx.strokeStyle = "rgb(150, 200, 255)";
            ctx.lineWidth = 1.7 * q.s;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
            prev = q;
          }
          const r = 8.5 * prev.s;
          ctx.globalAlpha = fade * 0.85;
          ctx.drawImage(p.next === 0 ? pale : blue, prev.x - r, prev.y - r, r * 2, r * 2);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      });
    },
  };
}

export function PlatformsHero() {
  const ref = useRef<HTMLCanvasElement>(null);
  useLiveCanvas(ref, createCoreScene);
  return <canvas ref={ref} className="sv-live-canvas" aria-hidden />;
}
