"use client";

import { useRef } from "react";
import {
  camera,
  glowSprite,
  lerp3,
  smooth,
  useLiveCanvas,
  type LiveScene,
  type V3,
} from "@/components/services-v1/live-canvas";

/**
 * The Advisory hero visual (December 2026): a course, plotted live.
 *
 * A field of options lies on a ground plane, in stages from near to far. At each stage, signals
 * scout every option ahead; one is chosen and the course extends to it in a warm line. The course
 * ends at the logo mark (four half-square triangles, right angle top-right), standing over a
 * ring of dial ticks, a nod to the dial the page used before. Then the course clears and a new
 * one is plotted. Same drawing engine and palette as the other pillar heroes.
 *
 * Decorative only (the figure around it is aria-hidden).
 */

type Node = { p: V3; col: number; act: number; seen: number };
type Signal = { a: number; b: number; t: number; speed: number; alpha: number };
type Ripple = { p: V3; t: number; warm: boolean };

const BASE_YAW = 0.58;
const BASE_PITCH = -0.86;
const DEST = { x: 2.35, y: 0, z: 0.15 };
const RING = 0.66;
const MARK = { cell: 0.4, gap: 0.07, lift: 0.3 };

const SAND = "236, 214, 170";

function buildField() {
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const nodes: Node[] = [{ p: { x: -2.35, y: 0, z: -0.2 }, col: 0, act: 0, seen: 0 }];
  const cols: number[][] = [[0]];
  [-1.4, -0.47, 0.47, 1.4].forEach((x, c) => {
    const ids: number[] = [];
    [-1.15, 0, 1.15].forEach((z) => {
      ids.push(nodes.length);
      nodes.push({
        p: { x: x + (rand() - 0.5) * 0.28, y: 0, z: z + (rand() - 0.5) * 0.5 },
        col: c + 1,
        act: 0,
        seen: 0,
      });
    });
    cols.push(ids);
  });
  cols.push([nodes.length]);
  nodes.push({ p: DEST, col: cols.length - 1, act: 0, seen: 0 });
  const edges: [number, number][] = [];
  for (let c = 0; c < cols.length - 1; c++) for (const a of cols[c]) for (const b of cols[c + 1]) edges.push([a, b]);
  return { nodes, cols, edges };
}

function createCourseScene(): LiveScene {
  const { cam, project, fit } = camera(8);
  const blue = glowSprite("110,176,255");
  const pale = glowSprite("190,224,250");
  const warm = glowSprite(SAND);
  const { nodes, cols, edges } = buildField();
  const dest = nodes.length - 1;

  // The logo mark stands upright over the destination, facing the camera at rest.
  const right = { x: Math.cos(BASE_YAW), z: -Math.sin(BASE_YAW) };
  const markPoint = (u: number, v: number): V3 => ({
    x: DEST.x + right.x * u,
    y: MARK.lift + v,
    z: DEST.z + right.z * u,
  });
  const tris: V3[][] = [];
  const size = MARK.cell * 2 + MARK.gap;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const u0 = -size / 2 + c * (MARK.cell + MARK.gap);
      const u1 = u0 + MARK.cell;
      const v1 = size - r * (MARK.cell + MARK.gap);
      const v0 = v1 - MARK.cell;
      tris.push([markPoint(u0, v1), markPoint(u1, v1), markPoint(u1, v0)]);
    }
  }
  const triLight = [0, 0, 0, 0];

  // The ground: a field of faint points that fades out towards its edges.
  const ground: V3[] = [];
  for (let x = -3.6; x <= 3.61; x += 0.3) for (let z = -2.4; z <= 2.41; z += 0.3) ground.push({ x, y: 0, z });

  const signals: Signal[] = [];
  const ripples: Ripple[] = [];
  let route: number[] = [0];
  let phase: "explore" | "commit" | "hold" | "fade" = "explore";
  let phaseT = 0;
  let routeAlpha = 1;
  let commit = { a: 0, b: 0, t: 0 };
  let markLight = 0;
  let arrivedAt = -1;
  let ringTurn = 0;
  let sinceWander = 0;
  let clock = 0;

  const ahead = () => cols[nodes[route[route.length - 1]].col + 1];
  const explore = () => {
    phase = "explore";
    phaseT = 0;
    const a = route[route.length - 1];
    for (const b of ahead()) signals.push({ a, b, t: 0, speed: 1 / (480 + Math.random() * 220), alpha: 0.9 });
  };
  explore();

  // Fit what is drawn: every option with room for its ring, the dial ring and the mark.
  const fitPoints: V3[] = [
    ...nodes.flatMap(({ p }) => [
      { x: p.x - 0.3, y: 0, z: p.z - 0.3 },
      { x: p.x + 0.3, y: 0, z: p.z + 0.3 },
      { x: p.x - 0.3, y: 0, z: p.z + 0.3 },
      { x: p.x + 0.3, y: 0, z: p.z - 0.3 },
    ]),
    ...[0, 1, 2, 3].map((k) => ({
      x: DEST.x + Math.cos((k * Math.PI) / 2) * RING,
      y: 0,
      z: DEST.z + Math.sin((k * Math.PI) / 2) * RING,
    })),
    ...tris.flat(),
  ];

  const ellipse = (ctx: CanvasRenderingContext2D, c: V3, r: number, from = 0, to = Math.PI * 2) => {
    const steps = 36;
    ctx.beginPath();
    for (let n = 0; n <= steps; n++) {
      const a = from + ((to - from) * n) / steps;
      const q = project({ x: c.x + Math.cos(a) * r, y: c.y, z: c.z + Math.sin(a) * r });
      if (n) ctx.lineTo(q.x, q.y);
      else ctx.moveTo(q.x, q.y);
    }
  };

  return {
    resize(w, h) {
      const [yaw, pitch] = [cam.yaw, cam.pitch];
      cam.yaw = BASE_YAW;
      cam.pitch = BASE_PITCH;
      fit(fitPoints, w, h, 0.86);
      cam.yaw = yaw;
      cam.pitch = pitch;
    },

    step(dt, time, pointer) {
      clock += dt;
      cam.yaw = BASE_YAW + Math.sin(time / 5600) * 0.08 + pointer.x * 0.1;
      cam.pitch = BASE_PITCH + Math.sin(time / 7200) * 0.03 + pointer.y * 0.05;
      ringTurn += dt * 0.00006;

      // Faint signals wander the field all the time: other options being weighed.
      sinceWander += dt;
      while (sinceWander > 420) {
        sinceWander -= 420;
        const [a, b] = edges[Math.floor(Math.random() * edges.length)];
        if (signals.length < 24) signals.push({ a, b, t: 0, speed: 1 / (1300 + Math.random() * 700), alpha: 0.35 });
      }
      for (let n = signals.length - 1; n >= 0; n--) {
        const s = signals[n];
        s.t += dt * s.speed;
        if (s.t >= 1) {
          nodes[s.b].seen = Math.max(nodes[s.b].seen, s.alpha);
          signals.splice(n, 1);
        }
      }

      phaseT += dt;
      if (phase === "explore" && phaseT > 720) {
        // Choose the next stop, preferring a steady line to a zig-zag.
        const a = route[route.length - 1];
        const options = ahead();
        const weights = options.map((b) => Math.exp(-Math.abs(nodes[b].p.z - nodes[a].p.z) / 0.6));
        let pick = Math.random() * weights.reduce((x, y) => x + y, 0);
        let b = options[0];
        for (let k = 0; k < options.length; k++) {
          pick -= weights[k];
          if (pick <= 0) {
            b = options[k];
            break;
          }
        }
        commit = { a, b, t: 0 };
        phase = "commit";
        phaseT = 0;
      } else if (phase === "commit") {
        commit.t = Math.min(1, phaseT / 680);
        if (commit.t >= 1) {
          const b = commit.b;
          nodes[b].act = 1;
          route.push(b);
          ripples.push({ p: nodes[b].p, t: 0, warm: true });
          if (b === dest) {
            phase = "hold";
            phaseT = 0;
            markLight = 1;
            arrivedAt = clock;
          } else explore();
        }
      } else if (phase === "hold" && phaseT > 2400) {
        phase = "fade";
        phaseT = 0;
      } else if (phase === "fade") {
        routeAlpha = 1 - Math.min(1, phaseT / 1000);
        if (phaseT > 1000) {
          route = [0];
          routeAlpha = 1;
          nodes[0].act = 1;
          ripples.push({ p: nodes[0].p, t: 0, warm: true });
          explore();
        }
      }

      for (let n = ripples.length - 1; n >= 0; n--) {
        ripples[n].t += dt / 1300;
        if (ripples[n].t >= 1) ripples.splice(n, 1);
      }
      // The mark's four cells light one after another as the course arrives.
      for (let k = 0; k < 4; k++) {
        const lit = arrivedAt >= 0 && clock - arrivedAt > k * 110 && phase === "hold";
        triLight[k] = lit ? Math.min(1, triLight[k] + dt / 160) : triLight[k] * Math.exp(-dt / 700);
      }
      markLight *= phase === "hold" ? 1 : Math.exp(-dt / 700);
      const decay = Math.exp(-dt / 700);
      nodes.forEach((n, id) => {
        n.act *= route.includes(id) && phase !== "fade" ? 1 : decay;
        n.seen *= Math.exp(-dt / 600);
      });
    },

    draw(ctx) {
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // Ground points
      ctx.fillStyle = "rgb(163, 203, 230)";
      for (const g of ground) {
        const f = 1 - (g.x * g.x) / 13 - (g.z * g.z) / 5.8;
        if (f <= 0) continue;
        const q = project(g);
        ctx.globalAlpha = 0.3 * f;
        const r = 1.1 * q.s;
        ctx.fillRect(q.x - r / 2, q.y - r / 2, r, r);
      }
      ctx.globalAlpha = 1;

      // Every possible leg of the course, faint
      ctx.strokeStyle = "rgba(148, 184, 208, 0.12)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (const [a, b] of edges) {
        const p = project(nodes[a].p);
        const q = project(nodes[b].p);
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
      }
      ctx.stroke();

      // The dial ring under the destination
      const ringGlow = 0.28 + markLight * 0.45;
      ctx.strokeStyle = `rgba(163, 203, 230, ${ringGlow * 0.6})`;
      ctx.lineWidth = 0.8;
      ellipse(ctx, DEST, RING * 0.66);
      ctx.stroke();
      ctx.beginPath();
      for (let k = 0; k < 72; k++) {
        const a = ringTurn + (k / 72) * Math.PI * 2;
        const r0 = k % 6 === 0 ? RING * 0.84 : RING * 0.92;
        const p = project({ x: DEST.x + Math.cos(a) * r0, y: 0, z: DEST.z + Math.sin(a) * r0 });
        const q = project({ x: DEST.x + Math.cos(a) * RING, y: 0, z: DEST.z + Math.sin(a) * RING });
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
      }
      ctx.strokeStyle = `rgba(163, 203, 230, ${ringGlow})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      // The needle: one warm mark that turns with the ring
      {
        const a = ringTurn * 2.4 + Math.PI * 0.85;
        const p = project({ x: DEST.x + Math.cos(a) * RING * 0.5, y: 0, z: DEST.z + Math.sin(a) * RING * 0.5 });
        const q = project({ x: DEST.x + Math.cos(a) * RING * 1.06, y: 0, z: DEST.z + Math.sin(a) * RING * 1.06 });
        ctx.strokeStyle = `rgba(${SAND}, ${0.55 + markLight * 0.4})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }

      // Ripples where the course lands
      for (const r of ripples) {
        const e = 1 - (1 - r.t) * (1 - r.t);
        ctx.strokeStyle = r.warm ? `rgba(${SAND}, ${(1 - r.t) * 0.7})` : `rgba(190, 224, 250, ${(1 - r.t) * 0.6})`;
        ctx.lineWidth = 1.2;
        ellipse(ctx, r.p, 0.08 + e * 0.5);
        ctx.stroke();
      }

      // Options: a ring on the ground and a point at its centre
      nodes.forEach((n, id) => {
        if (id === dest) return;
        const onRoute = route.includes(id) && routeAlpha > 0;
        const lit = Math.max(n.act * routeAlpha, n.seen * 0.6);
        ctx.strokeStyle = onRoute
          ? `rgba(${SAND}, ${0.35 + 0.55 * routeAlpha})`
          : `rgba(163, 203, 230, ${0.28 + lit * 0.6})`;
        ctx.lineWidth = 1;
        ellipse(ctx, n.p, 0.12);
        ctx.stroke();
        const q = project(n.p);
        ctx.fillStyle = onRoute ? `rgb(${SAND})` : lit > 0.3 ? "rgb(230, 242, 255)" : "rgb(163, 203, 230)";
        ctx.globalAlpha = onRoute ? 0.6 + 0.4 * routeAlpha : 0.55 + lit * 0.45;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (2.1 + lit * 1.4) * q.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // The course so far, and the leg being drawn
      const legs: V3[] = route.map((id) => nodes[id].p);
      if (phase === "commit") legs.push(lerp3(nodes[commit.a].p, nodes[commit.b].p, smooth(commit.t)));
      const head = legs.length ? project(legs[legs.length - 1]) : null;
      if (legs.length > 1 && routeAlpha > 0) {
        const q = legs.map(project);
        const line = () => {
          ctx.beginPath();
          q.forEach((v, n) => (n ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)));
        };
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = `rgba(${SAND}, ${0.16 * routeAlpha})`;
        ctx.lineWidth = 7;
        line();
        ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = `rgba(${SAND}, ${0.92 * routeAlpha})`;
        ctx.lineWidth = 1.7;
        line();
        ctx.stroke();
      }

      // A thin beam from the ring up to the mark
      {
        const g0 = project(DEST);
        const g1 = project({ ...DEST, y: MARK.lift });
        const grad = ctx.createLinearGradient(g0.x, g0.y, g1.x, g1.y);
        grad.addColorStop(0, "rgba(190, 224, 250, 0)");
        grad.addColorStop(1, `rgba(190, 224, 250, ${0.25 + markLight * 0.5})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(g0.x, g0.y);
        ctx.lineTo(g1.x, g1.y);
        ctx.stroke();
      }

      // The logo mark
      tris.forEach((t, k) => {
        const q = t.map(project);
        ctx.beginPath();
        q.forEach((v, n) => (n ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)));
        ctx.closePath();
        ctx.fillStyle = `rgba(148, 184, 208, ${0.24 + triLight[k] * 0.62})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(210, 232, 250, ${0.5 + triLight[k] * 0.45})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      ctx.globalCompositeOperation = "lighter";

      // Signals scouting the options ahead
      for (const s of signals) {
        const A = nodes[s.a].p;
        const B = nodes[s.b].p;
        const h1 = project(lerp3(A, B, s.t));
        const t1 = project(lerp3(A, B, Math.max(0, s.t - 0.2)));
        const grad = ctx.createLinearGradient(t1.x, t1.y, h1.x, h1.y);
        grad.addColorStop(0, "rgba(110,176,255,0)");
        grad.addColorStop(1, "rgba(150,200,255,0.9)");
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6 * h1.s;
        ctx.beginPath();
        ctx.moveTo(t1.x, t1.y);
        ctx.lineTo(h1.x, h1.y);
        ctx.stroke();
        const r = 9 * h1.s;
        ctx.drawImage(s.alpha > 0.5 ? blue : pale, h1.x - r, h1.y - r, r * 2, r * 2);
      }

      // The head of the course
      if (head && routeAlpha > 0 && phase !== "hold") {
        const r = 16 * head.s;
        ctx.globalAlpha = 0.9 * routeAlpha;
        ctx.drawImage(warm, head.x - r, head.y - r, r * 2, r * 2);
      }

      // Glow on the mark as the course arrives
      const lit = Math.max(...triLight);
      if (lit > 0.02) {
        const q = project({ x: DEST.x, y: MARK.lift + size / 2, z: DEST.z });
        const r = 90 * q.s * (0.6 + lit * 0.5);
        ctx.globalAlpha = lit * 0.5;
        ctx.drawImage(blue, q.x - r, q.y - r, r * 2, r * 2);
        const g = project(DEST);
        const rg = 60 * g.s;
        ctx.globalAlpha = lit * 0.35;
        ctx.drawImage(warm, g.x - rg, g.y - rg * 0.5, rg * 2, rg);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

export function AdvisoryHero() {
  const ref = useRef<HTMLCanvasElement>(null);
  useLiveCanvas(ref, createCourseScene);
  return <canvas ref={ref} className="sv-live-canvas" aria-hidden />;
}
