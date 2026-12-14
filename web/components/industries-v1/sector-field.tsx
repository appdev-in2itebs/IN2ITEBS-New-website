"use client";

import { useCallback, useEffect, useRef } from "react";
import { camera, glowSprite, useLiveCanvas, type LiveScene, type V3 } from "@/components/services-v1/live-canvas";

/**
 * The Industries hero visual (December 2026): the nine sectors as a live field.
 *
 * Nine tiles stand on a tilted plane, three by three, each carrying the logo mark (four half-square
 * triangles, right angle top-right) and the sector's short name. Signals run along the lines
 * between them. Choose a sector in the picker beside it, or click a tile, and that tile rises and
 * lights while the signals converge on it. Same drawing engine and palette as the pillar heroes.
 *
 * Decorative and pointer-only: the figure around it is aria-hidden, and the picker is the
 * accessible control. The two talk through one window event, PICK_EVENT.
 */

export const PICK_EVENT = "industries:pick";
export type PickDetail = { slug: string | null; from: "canvas" | "picker" };

export function announcePick(detail: PickDetail) {
  window.dispatchEvent(new CustomEvent<PickDetail>(PICK_EVENT, { detail }));
}

type Sector = { slug: string; label: string };
type Tile = Sector & { c: V3; i: number; j: number; act: number; lift: number; on: number };
type Pulse = { route: number[]; d: number; speed: number; next: number };
type State = { picked: number; hover: number; hits: { x: number; y: number; r: number }[] };

const GAP = 1.5;
const HALF = 0.44;
const THICK = 0.09;
const BASE_YAW = 0.6;
const BASE_PITCH = -0.74;

function createFieldScene(sectors: Sector[], state: State): LiveScene {
  const { cam, project, fit } = camera(8);
  const blue = glowSprite("110,176,255");
  const pale = glowSprite("190,224,250");
  const font = getComputedStyle(document.body).fontFamily || "sans-serif";

  const tiles: Tile[] = sectors.map((s, n) => {
    const i = n % 3;
    const j = Math.floor(n / 3);
    return { ...s, i, j, c: { x: (i - 1) * GAP, y: 0, z: (1 - j) * GAP }, act: 0, lift: 0, on: 0 };
  });
  const at = (i: number, j: number) => tiles.findIndex((t) => t.i === i && t.j === j);
  const edges: [number, number][] = [];
  for (const t of tiles) {
    const a = tiles.indexOf(t);
    if (t.i < 2) edges.push([a, at(t.i + 1, t.j)]);
    if (t.j < 2) edges.push([a, at(t.i, t.j + 1)]);
  }

  const pulses: Pulse[] = [];
  const spawn = () => {
    let cur = Math.floor(Math.random() * tiles.length);
    const route = [cur];
    if (state.picked >= 0 && state.picked !== cur) {
      // Converge: one step at a time towards the chosen tile.
      const goal = tiles[state.picked];
      while (cur !== state.picked) {
        const t = tiles[cur];
        const moveI = t.i !== goal.i && (t.j === goal.j || Math.random() < 0.5);
        cur = moveI ? at(t.i + Math.sign(goal.i - t.i), t.j) : at(t.i, t.j + Math.sign(goal.j - t.j));
        route.push(cur);
      }
    } else {
      // Wander a few steps across the field.
      const steps = 2 + Math.floor(Math.random() * 3);
      for (let s = 0; s < steps; s++) {
        const t = tiles[cur];
        const options = [
          at(t.i - 1, t.j),
          at(t.i + 1, t.j),
          at(t.i, t.j - 1),
          at(t.i, t.j + 1),
        ].filter((k) => k >= 0 && k !== route[route.length - 2]);
        cur = options[Math.floor(Math.random() * options.length)];
        route.push(cur);
      }
    }
    if (route.length > 1) pulses.push({ route, d: 0, speed: 0.0016 + Math.random() * 0.0007, next: 1 });
  };

  const top = (t: Tile, dy = 0): V3 => ({ x: t.c.x, y: t.lift + dy, z: t.c.z });
  const pointOn = (p: Pulse): V3 => {
    const k = Math.min(p.route.length - 2, Math.floor(p.d));
    const f = Math.min(1, p.d - k);
    const a = top(tiles[p.route[k]]);
    const b = top(tiles[p.route[k + 1]]);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f };
  };

  const bounds: V3[] = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [-THICK, 0.5]) bounds.push({ x: sx * (GAP + HALF), y, z: sz * (GAP + HALF + 0.4) });

  let since = 0;
  let w = 0;
  let h = 0;

  const poly = (ctx: CanvasRenderingContext2D, pts: V3[]) => {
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
      fit(bounds, w, h, 0.9);
      cam.yaw = yaw;
      cam.pitch = pitch;
    },

    step(dt, time, pointer) {
      cam.yaw = BASE_YAW + Math.sin(time / 6200) * 0.08 + pointer.x * 0.08;
      cam.pitch = BASE_PITCH + Math.sin(time / 7800) * 0.03 + pointer.y * 0.04;

      since += dt;
      const every = state.picked >= 0 ? 170 : 360;
      while (since > every) {
        since -= every;
        if (pulses.length < 26) spawn();
      }
      for (let n = pulses.length - 1; n >= 0; n--) {
        const p = pulses[n];
        p.d += dt * p.speed;
        while (p.next < p.route.length && p.d >= p.next) {
          tiles[p.route[p.next]].act = Math.min(1, tiles[p.route[p.next]].act + 0.55);
          p.next++;
        }
        if (p.d >= p.route.length - 1) pulses.splice(n, 1);
      }
      const decay = Math.exp(-dt / 700);
      const ease = 1 - Math.exp(-dt / 260);
      tiles.forEach((t, n) => {
        t.act *= decay;
        const chosen = n === state.picked;
        const hovered = n === state.hover;
        t.on += ((chosen ? 1 : hovered ? 0.45 : 0) - t.on) * ease;
        t.lift += ((chosen ? 0.36 : hovered ? 0.12 : 0) - t.lift) * ease;
      });
    },

    draw(ctx) {
      ctx.lineJoin = "round";
      const dim = state.picked >= 0 ? 0.55 : 1;

      // The lines between sectors, on the ground.
      ctx.strokeStyle = "rgba(148, 184, 208, 0.22)";
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      for (const [a, b] of edges) {
        const p = project({ ...tiles[a].c, y: -THICK });
        const q = project({ ...tiles[b].c, y: -THICK });
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiles, far to near.
      const order = tiles
        .map((t, n) => ({ t, n, z: project(t.c).z }))
        .sort((a, b) => b.z - a.z);
      const hits: State["hits"] = [];
      const labels: { text: string; x: number; y: number; size: number; bold: boolean; alpha: number }[] = [];
      for (const { t, n } of order) {
        const y = t.lift;
        const glow = Math.max(t.on, t.act * 0.8);
        const fade = n === state.picked ? 1 : dim + (1 - dim) * t.on;
        const corners: V3[] = [
          { x: t.c.x - HALF, y, z: t.c.z + HALF },
          { x: t.c.x + HALF, y, z: t.c.z + HALF },
          { x: t.c.x + HALF, y, z: t.c.z - HALF },
          { x: t.c.x - HALF, y, z: t.c.z - HALF },
        ];

        // Sides that face the camera.
        const centre = project(top(t)).z;
        for (let s = 0; s < 4; s++) {
          const a = corners[s];
          const b = corners[(s + 1) % 4];
          const mid = { x: (a.x + b.x) / 2, y, z: (a.z + b.z) / 2 };
          if (project(mid).z > centre) continue;
          poly(ctx, [a, b, { ...b, y: -THICK }, { ...a, y: -THICK }]);
          ctx.fillStyle = `rgba(28, 68, 132, ${0.55 * fade + 0.2 * t.on})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(163, 203, 230, ${0.2 * fade + 0.3 * t.on})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Face.
        const face = poly(ctx, corners);
        ctx.fillStyle = `rgba(${20 + 20 * glow}, ${52 + 40 * glow}, ${110 + 50 * glow}, ${0.6 * fade + 0.3 * t.on})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(190, 224, 250, ${0.3 * fade + 0.55 * glow})`;
        ctx.lineWidth = 1 + t.on * 0.6;
        ctx.stroke();

        // The logo mark: a 2x2 grid of half-square triangles, right angle top-right.
        const cell = HALF * 0.36;
        const gap = HALF * 0.07;
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 2; c++) {
            // The far edge reads as the top, +x as the right (as on the Enterprise Platforms hero).
            const x0 = t.c.x - cell - gap / 2 + c * (cell + gap);
            const x1 = x0 + cell;
            const zTop = t.c.z + cell + gap / 2 - r * (cell + gap);
            const zBottom = zTop - cell;
            poly(ctx, [
              { x: x0, y: y + 0.01, z: zTop },
              { x: x1, y: y + 0.01, z: zTop },
              { x: x1, y: y + 0.01, z: zBottom },
            ]);
            ctx.fillStyle = `rgba(148, 184, 208, ${0.14 * fade + 0.7 * glow})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(210, 232, 250, ${0.3 * fade + 0.6 * glow})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Light.
        if (glow > 0.02) {
          const q = project(top(t, 0.05));
          const r = (n === state.picked ? 120 : 50) * q.s * (0.5 + glow * 0.7) * (w / 560);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = glow * (n === state.picked ? 0.5 : 0.4);
          ctx.drawImage(blue, q.x - r, q.y - r, r * 2, r * 2);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }

        // Name, under the tile's front corner.
        const xs = face.map((v) => v.x);
        const ys = face.map((v) => v.y);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        const bottom = Math.max(...ys);
        const size = Math.max(10, Math.min(13.5, w / 44)) + t.on * 1.5;
        labels.push({ text: t.label, x: cx, y: bottom + 8, size, bold: t.on > 0.5, alpha: 0.5 * fade + 0.5 * t.on });
        hits[n] = { x: cx, y: (Math.min(...ys) + bottom) / 2, r: (Math.max(...xs) - Math.min(...xs)) / 2 };
      }
      state.hits = hits;

      // Names last, so no tile covers one, each on a soft dark halo.
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.shadowColor = "rgba(8, 22, 52, 0.95)";
      ctx.shadowBlur = 8;
      for (const l of labels) {
        ctx.font = `${l.bold ? 600 : 500} ${l.size}px ${font}`;
        ctx.fillStyle = `rgba(232, 240, 250, ${l.alpha})`;
        ctx.fillText(l.text, l.x, l.y);
      }
      ctx.shadowBlur = 0;
      ctx.shadowColor = "transparent";

      // Signals: a bright head with a short tail.
      ctx.globalCompositeOperation = "lighter";
      for (const p of pulses) {
        const head = pointOn(p);
        const tailD = Math.max(0, p.d - 0.28);
        const tail = pointOn({ ...p, d: tailD });
        const a = project(tail);
        const b = project(head);
        const fadeIn = Math.min(1, p.d / 0.3);
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, "rgba(150, 200, 255, 0)");
        grad.addColorStop(1, `rgba(170, 214, 255, ${0.9 * fadeIn})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8 * b.s;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        const r = 9 * b.s;
        ctx.globalAlpha = fadeIn;
        ctx.drawImage(state.picked >= 0 ? pale : blue, b.x - r, b.y - r, r * 2, r * 2);
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

export function SectorField({ sectors }: { sectors: Sector[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef<State>({ picked: -1, hover: -1, hits: [] });
  const create = useCallback(() => createFieldScene(sectors, state.current), [sectors]);
  useLiveCanvas(ref, create);

  useEffect(() => {
    const onPick = (e: Event) => {
      const { slug } = (e as CustomEvent<PickDetail>).detail;
      state.current.picked = slug ? sectors.findIndex((s) => s.slug === slug) : -1;
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, [sectors]);

  const hitAt = (e: React.PointerEvent | React.MouseEvent) => {
    const box = ref.current!.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    let best = -1;
    let bestD = Infinity;
    state.current.hits.forEach((hit, n) => {
      const d = Math.hypot(x - hit.x, (y - hit.y) * 1.6);
      if (d < hit.r * 1.1 && d < bestD) {
        best = n;
        bestD = d;
      }
    });
    return best;
  };

  return (
    <canvas
      ref={ref}
      className="sv-live-canvas iv-field"
      aria-hidden
      onPointerMove={(e) => {
        const n = e.pointerType === "mouse" ? hitAt(e) : -1;
        state.current.hover = n;
        ref.current!.style.cursor = n >= 0 ? "pointer" : "";
      }}
      onPointerLeave={() => {
        state.current.hover = -1;
      }}
      onClick={(e) => {
        const n = hitAt(e);
        if (n < 0) return;
        const slug = n === state.current.picked ? null : sectors[n].slug;
        state.current.picked = slug ? n : -1;
        announcePick({ slug, from: "canvas" });
      }}
    />
  );
}
