"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * The Digital, Data & AI hero (owner, 14 Dec 2026: "a hero that highlights AI really well").
 *
 * A model drawn as a turning lattice of points. Business inputs on the left flow into it; each
 * arrival sets off a signal that crosses the lattice, and when the signal settles a decision flows
 * out to the right. The chip under the model carries the rule every AI output follows here: it is
 * reviewed before it reaches a decision.
 *
 * Canvas 2D, no library. Paused off screen and in background tabs; one still frame, with no
 * movement, under prefers-reduced-motion. Decorative: the figure around it is aria-hidden.
 */

type Chip = { label: string; side: "in" | "out"; top: number; edge: number };

// top and edge are percentages of the figure. edge is the distance from the chip's own side.
const CHIPS: Chip[] = [
  { label: "Invoices and PDFs", side: "in", top: 15, edge: 0 },
  { label: "Meter images", side: "in", top: 46, edge: -5 },
  { label: "Maintenance history", side: "in", top: 77, edge: 1 },
  { label: "Demand forecast", side: "out", top: 19, edge: 0 },
  { label: "Anomaly flagged", side: "out", top: 50, edge: -5 },
  { label: "Answer, with sources", side: "out", top: 81, edge: 1 },
];

// an outer shell, slightly irregular so it reads as a network rather than a globe, and an inner core
const OUTER = 500;
const INNER = 150;
const N = OUTER + INNER;
const K = 3;

type Anchor = { x: number; y: number; ex: number; ey: number; c1x: number; c1y: number; side: "in" | "out" };
type Pulse = { path: number[]; hop: number; t: number; out: boolean };
type Flow = { a: number; t: number; speed: number; pulse: boolean };

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function bezier(a: Anchor, t: number, reverse: boolean) {
  const u = reverse ? 1 - t : t;
  const m = 1 - u;
  return {
    x: m * m * a.x + 2 * m * u * a.c1x + u * u * a.ex,
    y: m * m * a.y + 2 * m * u * a.c1y + u * u * a.ey,
  };
}

export function AiHeroScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── the lattice: a Fibonacci sphere, each point joined to its nearest neighbours
    const home = new Float32Array(N * 3);
    const from = new Float32Array(N * 3);
    const delay = new Float32Array(N);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      if (i < OUTER) {
        const y = Math.max(-1, Math.min(1, 1 - (i / (OUTER - 1)) * 2 + (Math.random() - 0.5) * 0.03));
        const r = Math.sqrt(1 - y * y);
        const th = golden * i + (Math.random() - 0.5) * 0.5;
        const rad = 0.95 + Math.random() * 0.1;
        home[i * 3] = Math.cos(th) * r * rad;
        home[i * 3 + 1] = y * rad;
        home[i * 3 + 2] = Math.sin(th) * r * rad;
      } else {
        const rad = 0.3 + Math.random() * 0.45;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        home[i * 3] = Math.sin(ph) * Math.cos(th) * rad;
        home[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * rad;
        home[i * 3 + 2] = Math.cos(ph) * rad;
      }
      const s = 1.6 + Math.random() * 1.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      from[i * 3] = Math.sin(ph) * Math.cos(th) * s;
      from[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * s;
      from[i * 3 + 2] = Math.cos(ph) * s;
      delay[i] = 200 + Math.random() * 700;
    }
    const adj: number[][] = Array.from({ length: N }, () => []);
    const edgeSet = new Set<number>();
    for (let i = 0; i < N; i++) {
      const best: [number, number][] = [];
      for (let j = 0; j < N; j++) {
        if (j === i) continue;
        const dx = home[i * 3] - home[j * 3];
        const dy = home[i * 3 + 1] - home[j * 3 + 1];
        const dz = home[i * 3 + 2] - home[j * 3 + 2];
        const d = dx * dx + dy * dy + dz * dz;
        if (best.length < K) {
          best.push([d, j]);
          best.sort((p, q) => p[0] - q[0]);
        } else if (d < best[K - 1][0]) {
          best[K - 1] = [d, j];
          best.sort((p, q) => p[0] - q[0]);
        }
      }
      for (const [, j] of best) {
        const key = i < j ? i * N + j : j * N + i;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          adj[i].push(j);
          adj[j].push(i);
        }
      }
    }
    const edges = Uint16Array.from([...edgeSet].flatMap((key) => [Math.floor(key / N), key % N]));

    // ── projected positions, refreshed every frame
    const sx = new Float32Array(N);
    const sy = new Float32Array(N);
    const sd = new Float32Array(N);
    // how recently a signal passed through each point
    const flash = new Float32Array(N);

    let W = 0;
    let H = 0;
    let R = 0;
    let cx = 0;
    let cy = 0;
    let anchors: Anchor[] = [];
    const inputs = () => anchors.map((a, k) => (a.side === "in" ? k : -1)).filter((k) => k >= 0);
    const outputs = () => anchors.map((a, k) => (a.side === "out" ? k : -1)).filter((k) => k >= 0);

    const measure = () => {
      const box = wrap.getBoundingClientRect();
      W = box.width;
      H = box.height;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(W, H) * 0.27;
      cx = W / 2;
      cy = H * 0.48;
      anchors = CHIPS.map((chip, k) => {
        const el = chipRefs.current[k];
        const r = el?.getBoundingClientRect();
        const x = r ? (chip.side === "in" ? r.right : r.left) - box.left : chip.side === "in" ? W * 0.2 : W * 0.8;
        const y = r ? r.top + r.height / 2 - box.top : (H * chip.top) / 100;
        const ang = Math.atan2(y - cy, x - cx);
        const ex = cx + Math.cos(ang) * R * 0.9;
        const ey = cy + Math.sin(ang) * R * 0.9;
        return { x, y, ex, ey, c1x: (x + ex) / 2, c1y: y + (ey - y) * 0.15, side: chip.side };
      });
    };

    // ── motion state
    let rotY = 0.6;
    const tiltX = -0.32;
    let pX = 0;
    let pY = 0;
    let tpX = 0;
    let tpY = 0;
    const pulses: Pulse[] = [];
    const flows: Flow[] = [];
    let start = 0;
    let last = 0;
    let nextFlow = 1900;
    let nextAmbient = 1400;

    const project = (elapsed: number) => {
      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);
      const cX = Math.cos(tiltX + pY * 0.18);
      const sX = Math.sin(tiltX + pY * 0.18);
      for (let i = 0; i < N; i++) {
        const e = reduce ? 1 : easeOut(Math.min(1, Math.max(0, (elapsed - delay[i]) / 1500)));
        const x0 = from[i * 3] + (home[i * 3] - from[i * 3]) * e;
        const y0 = from[i * 3 + 1] + (home[i * 3 + 1] - from[i * 3 + 1]) * e;
        const z0 = from[i * 3 + 2] + (home[i * 3 + 2] - from[i * 3 + 2]) * e;
        const x1 = x0 * cY + z0 * sY;
        const z1 = -x0 * sY + z0 * cY;
        const y2 = y0 * cX - z1 * sX;
        const z2 = y0 * sX + z1 * cX;
        const f = 3 / (3 - z2);
        sx[i] = cx + x1 * R * f;
        sy[i] = cy + y2 * R * f;
        sd[i] = Math.min(1, Math.max(0, (z2 + 1) / 2));
      }
    };

    const nearestFront = (x: number, y: number) => {
      let best = 0;
      let bd = Infinity;
      for (let i = 0; i < N; i++) {
        if (sd[i] < 0.45) continue;
        const d = (sx[i] - x) ** 2 + (sy[i] - y) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      return best;
    };

    const walk = (startNode: number, hops: number) => {
      const path = [startNode];
      for (let h = 0; h < hops; h++) {
        const at = path[path.length - 1];
        const back = path[path.length - 2];
        const options = adj[at].filter((n) => n !== back);
        path.push(options[Math.floor(Math.random() * options.length)] ?? adj[at][0]);
      }
      return path;
    };

    const draw = (elapsed: number) => {
      ctx.clearRect(0, 0, W, H);
      project(elapsed);
      const intro = reduce ? 1 : Math.min(1, elapsed / 1200);

      // the model's light, breathing slowly
      const breath = reduce ? 1 : 0.8 + 0.2 * Math.sin(elapsed / 1100);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
      glow.addColorStop(0, `rgba(61, 143, 224, ${0.3 * intro * breath})`);
      glow.addColorStop(0.55, `rgba(30, 74, 140, ${0.12 * intro})`);
      glow.addColorStop(1, "rgba(30, 74, 140, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // the flow paths between chips and the model
      const pathsIn = reduce ? 1 : Math.min(1, Math.max(0, (elapsed - 1500) / 800));
      if (pathsIn > 0) {
        ctx.save();
        ctx.lineWidth = 1;
        for (const a of anchors) {
          const out = a.side === "out";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(a.c1x, a.c1y, a.ex, a.ey);
          ctx.setLineDash([]);
          ctx.strokeStyle = out ? `rgba(61, 143, 224, ${0.28 * pathsIn})` : `rgba(148, 184, 208, ${0.2 * pathsIn})`;
          ctx.stroke();
          // dashes running along the path: inward on the left, outward on the right
          ctx.setLineDash([3, 9]);
          ctx.lineDashOffset = reduce ? 0 : (out ? 1 : -1) * elapsed * 0.035;
          ctx.strokeStyle = out ? `rgba(120, 180, 240, ${0.75 * pathsIn})` : `rgba(163, 203, 230, ${0.6 * pathsIn})`;
          ctx.stroke();
        }
        ctx.restore();
      }

      // the lattice, in three depth bands so each band is one stroke
      const bands = [0.05, 0.12, 0.24];
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        for (let e = 0; e < edges.length; e += 2) {
          const i = edges[e];
          const j = edges[e + 1];
          const d = (sd[i] + sd[j]) / 2;
          if (Math.min(2, Math.floor(d * 3)) !== b) continue;
          ctx.moveTo(sx[i], sy[i]);
          ctx.lineTo(sx[j], sy[j]);
        }
        ctx.strokeStyle = `rgba(148, 184, 208, ${bands[b] * intro})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          if (Math.min(2, Math.floor(sd[i] * 3)) !== b) continue;
          const r = 0.55 + sd[i] * 1.25;
          ctx.moveTo(sx[i] + r, sy[i]);
          ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2);
        }
        ctx.fillStyle = `rgba(163, 203, 230, ${(0.22 + b * 0.3) * intro})`;
        ctx.fill();
      }

      // points a signal has just passed through
      for (let i = 0; i < N; i++) {
        const f = flash[i];
        if (f < 0.04) continue;
        const d = 0.4 + 0.6 * sd[i];
        const halo = ctx.createRadialGradient(sx[i], sy[i], 0, sx[i], sy[i], 4 + f * 8);
        halo.addColorStop(0, `rgba(120, 180, 240, ${0.5 * f * d})`);
        halo.addColorStop(1, "rgba(61, 143, 224, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(sx[i] - 12, sy[i] - 12, 24, 24);
        ctx.fillStyle = `rgba(190, 222, 250, ${0.9 * f * d})`;
        ctx.beginPath();
        ctx.arc(sx[i], sy[i], 1.2 + f * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // signals crossing the model
      for (const p of pulses) {
        const a = p.path[p.hop];
        const b = p.path[p.hop + 1];
        const x = sx[a] + (sx[b] - sx[a]) * p.t;
        const y = sy[a] + (sy[b] - sy[a]) * p.t;
        const d = 0.35 + 0.65 * Math.max(sd[a], sd[b]);
        ctx.strokeStyle = `rgba(61, 143, 224, ${0.85 * d})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        const tail = Math.max(0, p.hop - 2);
        ctx.moveTo(sx[p.path[tail]], sy[p.path[tail]]);
        for (let h = tail + 1; h <= p.hop; h++) ctx.lineTo(sx[p.path[h]], sy[p.path[h]]);
        ctx.lineTo(x, y);
        ctx.stroke();
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 9);
        halo.addColorStop(0, `rgba(120, 180, 240, ${0.55 * d})`);
        halo.addColorStop(1, "rgba(61, 143, 224, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(x - 9, y - 9, 18, 18);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * d})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // inputs travelling in and decisions travelling out
      for (const f of flows) {
        const a = anchors[f.a];
        if (!a) continue;
        const { x, y } = bezier(a, f.t, a.side === "out");
        const alpha = Math.sin(Math.PI * Math.min(1, f.t * 1.05));
        const out = a.side === "out";
        const halo = ctx.createRadialGradient(x, y, 0, x, y, out ? 8 : 6);
        halo.addColorStop(0, out ? `rgba(120, 180, 240, ${0.6 * alpha})` : `rgba(163, 203, 230, ${0.45 * alpha})`);
        halo.addColorStop(1, "rgba(61, 143, 224, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(x - 8, y - 8, 16, 16);
        ctx.fillStyle = out ? `rgba(255, 255, 255, ${alpha})` : `rgba(220, 235, 245, ${0.9 * alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, out ? 1.9 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (elapsed: number, dt: number) => {
      pX += (tpX - pX) * Math.min(1, dt / 600);
      pY += (tpY - pY) * Math.min(1, dt / 600);
      rotY += dt * 0.00011 + (pX * 0.0002 * dt) / 16;
      const fade = Math.exp(-dt / 520);
      for (let i = 0; i < N; i++) flash[i] *= fade;

      if (elapsed > nextFlow && anchors.length) {
        const ins = inputs();
        flows.push({
          a: ins[Math.floor(Math.random() * ins.length)],
          t: 0,
          speed: 0.00055 + Math.random() * 0.0002,
          pulse: true,
        });
        nextFlow = elapsed + 550 + Math.random() * 650;
      }
      if (elapsed > nextAmbient && elapsed > 1600) {
        pulses.push({ path: walk(Math.floor(Math.random() * N), 6), hop: 0, t: 0, out: false });
        nextAmbient = elapsed + 380 + Math.random() * 520;
      }

      for (let k = flows.length - 1; k >= 0; k--) {
        const f = flows[k];
        f.t += f.speed * dt;
        if (f.t >= 1) {
          const a = anchors[f.a];
          if (a && a.side === "in" && f.pulse) {
            pulses.push({
              path: walk(nearestFront(a.ex, a.ey), 7 + Math.floor(Math.random() * 3)),
              hop: 0,
              t: 0,
              out: true,
            });
          }
          flows.splice(k, 1);
        }
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.t += dt / 170;
        while (p.t >= 1 && p.hop < p.path.length - 1) {
          p.t -= 1;
          p.hop += 1;
          flash[p.path[p.hop]] = 1;
        }
        if (p.hop >= p.path.length - 1) {
          if (p.out) {
            const outs = outputs();
            flows.push({
              a: outs[Math.floor(Math.random() * outs.length)],
              t: 0,
              speed: 0.0006 + Math.random() * 0.0002,
              pulse: false,
            });
          }
          pulses.splice(k, 1);
        }
      }
    };

    let raf = 0;
    let visible = true;
    let running = false;
    const frame = (now: number) => {
      if (!start) {
        start = now;
        last = now;
      }
      const dt = Math.min(64, now - last);
      last = now;
      const elapsed = now - start;
      step(elapsed, dt);
      draw(elapsed);
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame((now) => {
        last = now;
        frame(now);
      });
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    measure();
    if (reduce) draw(10_000);
    // the chips rise in; take their resting positions once they have landed
    const settle = window.setTimeout(measure, 2800);

    const ro = new ResizeObserver(() => {
      measure();
      if (reduce) draw(10_000);
    });
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(wrap);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onPointer = (e: PointerEvent) => {
      const box = wrap.getBoundingClientRect();
      tpX = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2)));
      tpY = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2)));
    };
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });
    play();

    return () => {
      pause();
      window.clearTimeout(settle);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div ref={wrapRef} className="sv-ai">
      <canvas ref={canvasRef} className="sv-ai__canvas" />
      {CHIPS.map((chip, k) => (
        <span
          key={chip.label}
          ref={(el) => {
            chipRefs.current[k] = el;
          }}
          className={`sv-ai__chip sv-ai__chip--${chip.side}`}
          style={
            {
              top: `${chip.top}%`,
              [chip.side === "in" ? "left" : "right"]: `${chip.edge}%`,
              "--i": k,
            } as CSSProperties
          }
        >
          {chip.label}
        </span>
      ))}
      <span className="sv-ai__review">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Reviewed before it reaches a decision
      </span>
    </div>
  );
}
