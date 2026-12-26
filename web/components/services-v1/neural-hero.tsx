"use client";

import { useEffect, useRef } from "react";

/**
 * The Digital, Data & AI hero visual (December 2026): a live stack of neural-network layers.
 *
 * Data points drift in from the left and land on the first layer; signals pulse from layer to
 * layer along sparse connections; the last layer is the logo mark (four half-square triangles,
 * right angle top-right), which lights up as signals arrive. Drawn on a 2D canvas with a small
 * perspective projection, so it needs no library and costs little.
 *
 * Kept calm (owner, 26 Dec 2026: "reduce the number of photons ... a bit jarring"): about nine
 * points of light move at once, a third of what there was, a little slower, and a node warms up
 * and fades where it used to flash.
 *
 * Decorative only (the figure around it is aria-hidden). Pauses when off screen or in a background
 * tab. With reduced motion it draws one settled frame and stops.
 */

type V3 = { x: number; y: number; z: number };
/** `act` is the light a node shows; it follows `lit`, which a signal sets on arrival and which fades. */
type Node = { p: V3; layer: number; lit: number; act: number; out: number[]; tri?: V3[] };
type Pulse = { a: number; b: number; t: number; speed: number };
type Mote = { from: V3; to: number; t: number; speed: number };

const LAYER_X = [-1.9, -0.65, 0.6, 1.85];
const GRID = [4, 5, 4];
const PANEL = 1;
/** A data point sets off for the first layer this often (ms). */
const MOTE_EVERY = 620;

function buildScene() {
  const nodes: Node[] = [];
  const byLayer: number[][] = [[], [], [], []];

  // Hidden layers: square grids on panels in the y–z plane.
  GRID.forEach((n, layer) => {
    const span = 0.72;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const z = -span + (2 * span * j) / (n - 1);
        const y = span - (2 * span * i) / (n - 1);
        byLayer[layer].push(nodes.length);
        nodes.push({ p: { x: LAYER_X[layer], y, z }, layer, lit: 0, act: 0, out: [] });
      }
    }
  });

  // Output layer: the logo mark. A 2x2 grid of cells, each a half-square triangle with its right
  // angle top-right (vertices top-left, top-right, bottom-right). The node sits at its centroid.
  const cell = 0.66;
  const gap = 0.12;
  const x = LAYER_X[3];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const z0 = -cell - gap / 2 + c * (cell + gap);
      const z1 = z0 + cell;
      const y1 = cell + gap / 2 - r * (cell + gap);
      const y0 = y1 - cell;
      const tri = [
        { x, y: y1, z: z0 },
        { x, y: y1, z: z1 },
        { x, y: y0, z: z1 },
      ];
      const centroid = { x, y: (y1 + y1 + y0) / 3, z: (z0 + z1 + z1) / 3 };
      byLayer[3].push(nodes.length);
      nodes.push({ p: centroid, layer: 3, lit: 0, act: 0, out: [], tri });
    }
  }

  // Sparse connections forward, seeded so the picture is the same on every visit.
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let layer = 0; layer < 3; layer++) {
    const next = byLayer[layer + 1];
    for (const id of byLayer[layer]) {
      const count = layer === 2 ? 1 + Math.floor(rand() * 2) : 2 + Math.floor(rand() * 2);
      const picks = new Set<number>();
      while (picks.size < Math.min(count, next.length)) picks.add(next[Math.floor(rand() * next.length)]);
      nodes[id].out = [...picks];
    }
  }
  return { nodes, byLayer };
}

function glowSprite(rgb: string) {
  const s = document.createElement("canvas");
  s.width = s.height = 64;
  const g = s.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.25, `rgba(${rgb},0.55)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return s;
}

export function NeuralHero() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { nodes, byLayer } = buildScene();
    const pulses: Pulse[] = [];
    const motes: Mote[] = [];
    const blue = glowSprite("110,176,255");
    const pale = glowSprite("190,224,250");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let ready = false;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (ready) fit();
      // Resizing clears the canvas: draw again at once so it never flashes empty.
      if (ready) draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Camera
    const BASE_YAW = -1.0;
    const BASE_PITCH = -0.2;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    let yaw = BASE_YAW;
    let pitch = BASE_PITCH;
    const D = 8;
    // Camera space at unit scale: a perspective projection whose output is proportional to the
    // unit, so the scene can be fitted to the canvas once per resize.
    const view = (p: V3) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;
      const s = D / (D + z2);
      return { x: x1 * s, y: -y2 * s, s, z: z2 };
    };
    let unit = 1;
    let cx = 0;
    let cy0 = 0;
    // Fit the panels (at rest) inside the canvas, leaving room for the camera's sway.
    const fit = () => {
      const [ky, kp] = [yaw, pitch];
      yaw = BASE_YAW;
      pitch = BASE_PITCH;
      let x0 = Infinity;
      let x1 = -Infinity;
      let y0 = Infinity;
      let y1 = -Infinity;
      for (const x of LAYER_X) {
        for (const [py, pz] of [
          [PANEL, -PANEL],
          [PANEL, PANEL],
          [-PANEL, PANEL],
          [-PANEL, -PANEL],
        ]) {
          const q = view({ x, y: py, z: pz });
          x0 = Math.min(x0, q.x);
          x1 = Math.max(x1, q.x);
          y0 = Math.min(y0, q.y);
          y1 = Math.max(y1, q.y);
        }
      }
      unit = Math.min((w * 0.9) / (x1 - x0), (h * 0.9) / (y1 - y0));
      cx = w / 2 - (unit * (x0 + x1)) / 2;
      cy0 = h / 2 - (unit * (y0 + y1)) / 2;
      yaw = ky;
      pitch = kp;
    };
    const project = (p: V3) => {
      const q = view(p);
      return { x: cx + q.x * unit, y: cy0 + q.y * unit, s: q.s * 1.15, z: q.z };
    };

    const spawnMote = () => {
      const to = byLayer[0][Math.floor(Math.random() * byLayer[0].length)];
      motes.push({
        from: { x: -3.6, y: (Math.random() - 0.5) * 2.2, z: (Math.random() - 0.5) * 2.2 },
        to,
        t: 0,
        speed: 1 / (2100 + Math.random() * 1100),
      });
    };
    const fire = (a: number) => {
      const out = nodes[a].out;
      if (!out.length) return;
      const b = out[Math.floor(Math.random() * out.length)];
      pulses.push({ a, b, t: 0, speed: 1 / (800 + Math.random() * 500) });
    };

    let sinceMote = 0;
    const step = (dt: number, time: number) => {
      px += (tx - px) * Math.min(1, dt / 600);
      py += (ty - py) * Math.min(1, dt / 600);
      yaw = BASE_YAW + Math.sin(time / 5200) * 0.09 + px * 0.1;
      pitch = BASE_PITCH + Math.sin(time / 6800) * 0.04 + py * 0.05;

      sinceMote += dt;
      while (sinceMote > MOTE_EVERY) {
        sinceMote -= MOTE_EVERY;
        spawnMote();
      }
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.t += dt * m.speed;
        if (m.t >= 1) {
          nodes[m.to].lit = 1;
          fire(m.to);
          motes.splice(i, 1);
        }
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += dt * p.speed;
        if (p.t >= 1) {
          const n = nodes[p.b];
          n.lit = 1;
          if (n.layer < 3 && Math.random() < 0.82) fire(p.b);
          pulses.splice(i, 1);
        }
      }
      const rise = 1 - Math.exp(-dt / 220);
      const fade = Math.exp(-dt / 650);
      const linger = Math.exp(-dt / 1900);
      for (const n of nodes) {
        n.act += (n.lit - n.act) * rise;
        n.lit *= n.layer === 3 ? linger : fade;
      }
    };

    const lerp3 = (a: V3, b: V3, t: number): V3 => ({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
    });

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";

      // Panels, back to front (the input layer is farthest away).
      const order = [0, 1, 2, 3].sort(
        (a, b) => project({ x: LAYER_X[b], y: 0, z: 0 }).z - project({ x: LAYER_X[a], y: 0, z: 0 }).z,
      );
      for (const layer of order) {
        const x = LAYER_X[layer];
        const c = [
          project({ x, y: PANEL, z: -PANEL }),
          project({ x, y: PANEL, z: PANEL }),
          project({ x, y: -PANEL, z: PANEL }),
          project({ x, y: -PANEL, z: -PANEL }),
        ];
        ctx.beginPath();
        c.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
        ctx.closePath();
        const last = layer === 3;
        ctx.fillStyle = last ? "rgba(36, 84, 150, 0.22)" : "rgba(30, 70, 135, 0.13)";
        ctx.fill();
        ctx.strokeStyle = last ? "rgba(190, 224, 250, 0.55)" : "rgba(163, 203, 230, 0.26)";
        ctx.lineWidth = last ? 1.2 : 1;
        ctx.stroke();
        // corner ticks, a little brighter
        ctx.strokeStyle = "rgba(190, 224, 250, 0.6)";
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 4; i++) {
          const a = c[i];
          const b1 = c[(i + 1) % 4];
          const b2 = c[(i + 3) % 4];
          ctx.beginPath();
          ctx.moveTo(a.x + (b1.x - a.x) * 0.1, a.y + (b1.y - a.y) * 0.1);
          ctx.lineTo(a.x, a.y);
          ctx.lineTo(a.x + (b2.x - a.x) * 0.1, a.y + (b2.y - a.y) * 0.1);
          ctx.stroke();
        }
      }

      // Connections
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(148, 184, 208, 0.075)";
      ctx.beginPath();
      for (const n of nodes) {
        const a = project(n.p);
        for (const b of n.out) {
          const q = project(nodes[b].p);
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(q.x, q.y);
        }
      }
      ctx.stroke();

      ctx.globalCompositeOperation = "lighter";

      // Incoming data
      for (const m of motes) {
        const e = m.t * m.t * (3 - 2 * m.t);
        const q = project(lerp3(m.from, nodes[m.to].p, e));
        const alpha = Math.min(1, m.t * 3) * 0.75;
        const r = 7 * q.s;
        ctx.globalAlpha = alpha;
        ctx.drawImage(pale, q.x - r, q.y - r, r * 2, r * 2);
      }

      // Signals: a bright head and a short fading tail
      for (const p of pulses) {
        const A = nodes[p.a].p;
        const B = nodes[p.b].p;
        const head = project(lerp3(A, B, p.t));
        const tail = project(lerp3(A, B, Math.max(0, p.t - 0.22)));
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, "rgba(110,176,255,0)");
        grad.addColorStop(1, "rgba(150,200,255,0.9)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8 * head.s;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();
        const r = 9.5 * head.s;
        ctx.drawImage(blue, head.x - r, head.y - r, r * 2, r * 2);
      }

      // Output: the logo mark
      ctx.globalCompositeOperation = "source-over";
      for (const id of byLayer[3]) {
        const n = nodes[id];
        const t = n.tri!.map(project);
        ctx.beginPath();
        t.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
        ctx.closePath();
        ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(148, 184, 208, ${0.2 + n.act * 0.65})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(210, 232, 250, ${0.45 + n.act * 0.5})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "lighter";
      for (const id of byLayer[3]) {
        const n = nodes[id];
        if (n.act < 0.02) continue;
        const q = project(n.p);
        const r = 60 * q.s * (0.6 + n.act * 0.6);
        ctx.globalAlpha = n.act * 0.55;
        ctx.drawImage(blue, q.x - r, q.y - r, r * 2, r * 2);
      }

      // Nodes
      for (const n of nodes) {
        if (n.layer === 3) continue;
        const q = project(n.p);
        const r = (2.2 + n.act * 1.6) * q.s;
        ctx.globalAlpha = 0.55 + n.act * 0.45;
        ctx.fillStyle = n.act > 0.3 ? "rgb(230, 242, 255)" : "rgb(163, 203, 230)";
        ctx.beginPath();
        ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (n.act > 0.02) {
          const g = 16 * q.s * (0.5 + n.act);
          ctx.globalAlpha = n.act * 0.8;
          ctx.drawImage(blue, q.x - g, q.y - g, g * 2, g * 2);
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    // Warm up until signals run through every layer, so the first frame is already alive.
    for (let i = 0, time = 0; i < 500; i++, time += 16) step(16, time);
    fit();
    ready = true;

    if (reduce) {
      draw();
      return () => ro.disconnect();
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const frame = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      step(dt, now);
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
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
    draw();
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="sv-neural" aria-hidden />;
}
