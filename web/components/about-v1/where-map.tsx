"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type Side = "left" | "right" | "above";
export type Pin = {
  city: string;
  kind: "centre" | "office";
  note?: string;
  x: number;
  y: number;
  /** Which side of the point the name sits on. */
  side?: Side;
};

const sideOf = (city: string): Side =>
  city === "Delhi NCR" || city === "Dubai" ? "above" : city === "Hyderabad" ? "left" : "right";

/**
 * Where we are (About v1): a dot map from Africa to South-East Asia, drawn once as it comes into
 * view. The land comes up in a wave from Bengaluru, the eight places light, and a route draws from
 * the headquarters to each of the others. After that only two things move: a slow ring around
 * Bengaluru and a point of light that runs along one route at a time.
 *
 * The first pin is where the routes start: the headquarters here, the local office on a region page.
 * Dots arrive packed from the server (content/about-map.ts). City names are real text, placed over
 * the canvas, so they stay sharp and readable. Under reduced motion the finished map stands.
 */
export function WhereMap({
  cols,
  rows,
  hex,
  aspect,
  pins,
}: {
  cols: number;
  rows: number;
  hex: string;
  aspect: number;
  pins: Pin[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const box = wrap.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const hq = pins[0];
    const dots: { x: number; y: number; d: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (!((parseInt(hex[i >> 2], 16) >> (3 - (i & 3))) & 1)) continue;
        const x = (c + 0.5 + (r % 2) * 0.5) / cols;
        const y = (r + 0.5) / rows;
        dots.push({ x, y, d: Math.hypot((x - hq.x) * aspect, y - hq.y) });
      }
    }
    const maxD = Math.max(...dots.map((p) => p.d));
    const routes = pins.slice(1).map((p, i) => ({ to: p, delay: 1.15 + i * 0.09 }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    let t = reduce ? 99 : 0;
    let started = reduce;

    const curve = (a: Pin, b: Pin) => {
      const ax = a.x * w;
      const ay = a.y * h;
      const bx = b.x * w;
      const by = b.y * h;
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      const len = Math.hypot(bx - ax, by - ay);
      // bow each route away from the straight line, always upward
      return { ax, ay, bx, by, cx: mx, cy: my - len * 0.28 };
    };
    const at = (q: ReturnType<typeof curve>, s: number) => {
      const u = 1 - s;
      return {
        x: u * u * q.ax + 2 * u * s * q.cx + s * s * q.bx,
        y: u * u * q.ay + 2 * u * s * q.cy + s * s * q.by,
      };
    };

    function draw() {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const r = Math.max(1, Math.min(2.4, w / cols / 3.3));
      // the land, in a wave from Bengaluru
      const front = (t / 1.1) * maxD;
      for (const p of dots) {
        const k = Math.max(0, Math.min(1, (front - p.d) / (maxD * 0.18)));
        if (k <= 0) continue;
        const near = Math.max(0, 1 - p.d / (maxD * 0.45));
        ctx.fillStyle = `rgba(148,184,208,${(0.3 + near * 0.3) * k})`;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // routes from the headquarters
      for (const route of routes) {
        const s = Math.max(0, Math.min(1, (t - route.delay) / 0.9));
        if (s <= 0) continue;
        const q = curve(hq, route.to);
        const e = 1 - Math.pow(1 - s, 3);
        ctx.strokeStyle = "rgba(236,214,170,0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(q.ax, q.ay);
        for (let n = 1; n <= 40; n++) {
          const pt = at(q, (n / 40) * e);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      // one point of light travels a route at a time, once the map has settled
      if (!reduce && t > 2.6) {
        const cycle = (t - 2.6) / 2.4;
        const route = routes[Math.floor(cycle) % routes.length];
        const s = cycle % 1;
        const pt = at(curve(hq, route.to), 1 - Math.pow(1 - s, 2));
        const a = Math.sin(s * Math.PI);
        const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 9);
        g.addColorStop(0, `rgba(255,244,220,${0.95 * a})`);
        g.addColorStop(1, "rgba(236,214,170,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      // the places
      pins.forEach((p, i) => {
        const s = Math.max(0, Math.min(1, (t - 0.75 - i * 0.07) / 0.5));
        if (s <= 0) return;
        const x = p.x * w;
        const y = p.y * h;
        const centre = p.kind === "centre";
        const e = 1 - Math.pow(1 - s, 3);
        ctx.fillStyle = centre ? `rgba(236,214,170,${e})` : `rgba(255,255,255,${e})`;
        ctx.beginPath();
        ctx.arc(x, y, (centre ? 4.5 : 4) * e, 0, Math.PI * 2);
        ctx.fill();
        if (i === 0 && !reduce && t > 1.6) {
          const pulse = ((t - 1.6) % 2.8) / 2.8;
          ctx.strokeStyle = `rgba(236,214,170,${0.55 * (1 - pulse)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, 6 + pulse * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduce) {
      box.dataset.in = "true";
      return () => ro.disconnect();
    }

    let raf = 0;
    let last = 0;
    let visible = false;
    const frame = (now: number) => {
      const dt = last ? Math.min(48, now - last) : 16;
      last = now;
      t += dt / 1000;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !visible || !started || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started) {
          started = true;
          box.dataset.in = "true";
        }
        if (visible) start();
        else stop();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(box);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [cols, rows, hex, aspect, pins]);

  return (
    <div ref={wrap} className="av-map" style={{ aspectRatio: String(aspect) } as CSSProperties} aria-hidden>
      <canvas ref={ref} className="av-map__canvas" />
      {pins.map((p, i) => (
        <span
          key={p.city}
          className={`av-map__label av-map__label--${p.kind}`}
          data-side={p.side ?? sideOf(p.city)}
          style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%`, "--i": i } as CSSProperties}
        >
          {p.city}
        </span>
      ))}
    </div>
  );
}
