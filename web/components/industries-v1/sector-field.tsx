"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { camera, glowSprite, useLiveCanvas, type LiveScene, type V3 } from "@/components/services-v1/live-canvas";

/**
 * The Industries hero visual (December 2026): the nine sectors as a live field.
 *
 * Nine tiles stand on a tilted plane, three by three, each carrying the logo mark (four half-square
 * triangles, right angle top-right) and the sector's short name, joined by lines. Choose a sector
 * in the picker beside it, or click a tile, and that tile rises and lights. Same drawing engine
 * and palette as the pillar heroes. The moving light signals along the lines are off unless
 * `signals` is set (owner, 18 Dec 2026: remove them).
 *
 * Decorative and pointer-only: the figure around it is aria-hidden, and the picker is the
 * accessible control. The two talk through one window event, PICK_EVENT.
 *
 * The same field also stands in for photographs on the sector and service page heroes (owner,
 * 14 Dec 2026: no real-world photos): given `focus`, it is a "you are here" map of the family the
 * page belongs to (the nine sectors, or a pillar's services). The page's own tile stands raised,
 * its mark in sand; clicking another tile opens that page (the same links are in the page's own
 * navigation for keyboard and screen-reader users).
 * Any count lays out on a grid: four as 2x2, six as 3x2, nine as 3x3 (seven leaves cells empty).
 */

export const PICK_EVENT = "industries:pick";
export type PickDetail = { slug: string | null; from: "canvas" | "picker" };

export function announcePick(detail: PickDetail) {
  window.dispatchEvent(new CustomEvent<PickDetail>(PICK_EVENT, { detail }));
}

type Sector = { slug: string; label: string };
type Tile = Sector & { c: V3; i: number; j: number; act: number; lift: number; on: number };
type Pulse = { route: number[]; d: number; speed: number; next: number };
type State = { picked: number; hover: number; hits: { x: number; y: number; r: number }[]; fixed: boolean };

const GAP = 1.5;
const HALF = 0.44;
const THICK = 0.09;
const BASE_YAW = 0.6;
const BASE_PITCH = -0.74;

function createFieldScene(sectors: Sector[], state: State, signals: boolean): LiveScene {
  const { cam, project, fit } = camera(8);
  const blue = glowSprite("110,176,255");
  const pale = glowSprite("190,224,250");
  const sand = glowSprite("236,214,170");
  const font = getComputedStyle(document.body).fontFamily || "sans-serif";

  const cols = sectors.length <= 4 ? 2 : 3;
  const rows = Math.ceil(sectors.length / cols);
  const tiles: Tile[] = sectors.map((s, n) => {
    const i = n % cols;
    const j = Math.floor(n / cols);
    return {
      ...s,
      i,
      j,
      c: { x: (i - (cols - 1) / 2) * GAP, y: 0, z: ((rows - 1) / 2 - j) * GAP },
      act: 0,
      lift: 0,
      on: 0,
    };
  });
  const at = (i: number, j: number) => tiles.findIndex((t) => t.i === i && t.j === j);
  const edges: [number, number][] = [];
  for (const t of tiles) {
    const a = tiles.indexOf(t);
    const right = at(t.i + 1, t.j);
    const below = at(t.i, t.j + 1);
    if (right >= 0) edges.push([a, right]);
    if (below >= 0) edges.push([a, below]);
  }

  const pulses: Pulse[] = [];
  const spawn = () => {
    let cur = Math.floor(Math.random() * tiles.length);
    const route = [cur];
    if (state.picked >= 0 && state.picked !== cur) {
      // Converge: one step at a time towards the chosen tile.
      const goal = tiles[state.picked];
      // A grid with an empty cell (seven tiles on 3x3) can block one axis: take the other step,
      // and give up after a few tries rather than loop.
      for (let guard = 0; cur !== state.picked && guard < 12; guard++) {
        const t = tiles[cur];
        const stepI = t.i !== goal.i ? at(t.i + Math.sign(goal.i - t.i), t.j) : -1;
        const stepJ = t.j !== goal.j ? at(t.i, t.j + Math.sign(goal.j - t.j)) : -1;
        const preferI = t.j === goal.j || Math.random() < 0.5;
        const next = preferI ? (stepI >= 0 ? stepI : stepJ) : stepJ >= 0 ? stepJ : stepI;
        if (next < 0) break;
        cur = next;
        route.push(cur);
      }
    } else {
      // Wander a few steps across the field.
      const steps = 2 + Math.floor(Math.random() * 3);
      for (let s = 0; s < steps; s++) {
        const t = tiles[cur];
        const options = [at(t.i - 1, t.j), at(t.i + 1, t.j), at(t.i, t.j - 1), at(t.i, t.j + 1)].filter(
          (k) => k >= 0 && k !== route[route.length - 2],
        );
        if (!options.length) break;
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
  const spanX = ((cols - 1) / 2) * GAP + HALF;
  const spanZ = ((rows - 1) / 2) * GAP + HALF + 0.4;
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) for (const y of [-THICK, 0.5]) bounds.push({ x: sx * spanX, y, z: sz * spanZ });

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
        if (signals && pulses.length < 26) spawn();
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
      const warm = state.fixed; // a "you are here" map: the page's own tile in sand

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
      const order = tiles.map((t, n) => ({ t, n, z: project(t.c).z })).sort((a, b) => b.z - a.z);
      const hits: State["hits"] = [];
      const labels: { text: string; x: number; y: number; size: number; bold: boolean; alpha: number }[] = [];
      for (const { t, n } of order) {
        const y = t.lift;
        const glow = Math.max(t.on, t.act * 0.8);
        const fade = n === state.picked ? 1 : dim + (1 - dim) * t.on;
        const home = warm && n === state.picked;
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
          ctx.fillStyle = home ? "rgba(24, 56, 112, 0.95)" : `rgba(28, 68, 132, ${0.55 * fade + 0.2 * t.on})`;
          ctx.fill();
          ctx.strokeStyle = home
            ? `rgba(236, 214, 170, ${0.25 + 0.3 * t.on})`
            : `rgba(163, 203, 230, ${0.2 * fade + 0.3 * t.on})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Face.
        const face = poly(ctx, corners);
        ctx.fillStyle = home
          ? "rgba(30, 66, 128, 0.96)"
          : `rgba(${20 + 20 * glow}, ${52 + 40 * glow}, ${110 + 50 * glow}, ${0.6 * fade + 0.3 * t.on})`;
        ctx.fill();
        ctx.strokeStyle = home
          ? `rgba(236, 214, 170, ${0.4 + 0.5 * t.on})`
          : `rgba(190, 224, 250, ${0.3 * fade + 0.55 * glow})`;
        ctx.lineWidth = 1 + t.on * 0.6;
        ctx.stroke();

        // The logo mark: a 2x2 grid of half-square triangles, right angle top-right.
        const cell = HALF * 0.36;
        const gap = HALF * 0.07;
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 2; c++) {
            // The far edge reads as the top, +x as the right (as on the Enterprise Systems hero).
            const x0 = t.c.x - cell - gap / 2 + c * (cell + gap);
            const x1 = x0 + cell;
            const zTop = t.c.z + cell + gap / 2 - r * (cell + gap);
            const zBottom = zTop - cell;
            poly(ctx, [
              { x: x0, y: y + 0.01, z: zTop },
              { x: x1, y: y + 0.01, z: zTop },
              { x: x1, y: y + 0.01, z: zBottom },
            ]);
            const here = home;
            ctx.fillStyle = here
              ? `rgba(236, 214, 170, ${0.25 + 0.7 * t.on})`
              : `rgba(148, 184, 208, ${0.14 * fade + 0.7 * glow})`;
            ctx.fill();
            ctx.strokeStyle = here
              ? `rgba(245, 230, 200, ${0.4 + 0.5 * t.on})`
              : `rgba(210, 232, 250, ${0.3 * fade + 0.6 * glow})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Light.
        if (glow > 0.02) {
          const q = project(top(t, 0.05));
          const r = (home ? 70 : n === state.picked ? 120 : 50) * q.s * (0.5 + glow * 0.7) * (w / 560);
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = glow * (home ? 0.28 : n === state.picked ? 0.5 : 0.4);
          ctx.drawImage(warm && n === state.picked ? sand : blue, q.x - r, q.y - r, r * 2, r * 2);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }

        // Name, under the tile's front corner.
        const xs = face.map((v) => v.x);
        const ys = face.map((v) => v.y);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        const bottom = Math.max(...ys);
        // Owner, 26 Dec 2026: names a little larger (were 10 to 13.5px).
        const size = Math.max(12, Math.min(16, w / 38)) + t.on * 1.5;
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

export function SectorField({
  sectors,
  focus,
  links,
  signals = false,
}: {
  sectors: Sector[];
  /** The page's own slug: the field becomes a fixed "you are here" map. */
  focus?: string;
  /** Where clicking each other tile goes, by slug (with focus). */
  links?: Record<string, string>;
  /** The moving light signals along the lines. Off everywhere since the owner asked (18 Dec 2026). */
  signals?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const fixedAt = focus ? sectors.findIndex((s) => s.slug === focus) : -1;
  const state = useRef<State>({ picked: fixedAt, hover: -1, hits: [], fixed: fixedAt >= 0 });
  const create = useCallback(() => createFieldScene(sectors, state.current, signals), [sectors, signals]);
  useLiveCanvas(ref, create);

  useEffect(() => {
    if (state.current.fixed) return;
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
        let n = e.pointerType === "mouse" ? hitAt(e) : -1;
        if (state.current.fixed && (n === state.current.picked || !links?.[sectors[n]?.slug])) n = -1;
        state.current.hover = n;
        ref.current!.style.cursor = n >= 0 ? "pointer" : "";
      }}
      onPointerLeave={() => {
        state.current.hover = -1;
      }}
      onClick={(e) => {
        const n = hitAt(e);
        if (n < 0) return;
        if (state.current.fixed) {
          const href = n === state.current.picked ? null : links?.[sectors[n].slug];
          if (href) router.push(href);
          return;
        }
        const slug = n === state.current.picked ? null : sectors[n].slug;
        state.current.picked = slug ? n : -1;
        announcePick({ slug, from: "canvas" });
      }}
    />
  );
}
