"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";

export type ExplorerPin = { city: string; kind: "centre" | "office"; x: number; y: number; market: string };
export type ExplorerMarket = {
  code: string;
  name: string;
  lead: string;
  entity: string;
  delivery: string;
  residency: string;
  proof?: string;
  /** The market's country page; left out while those pages are not linked. */
  href?: string;
  linkLabel: string;
};

/**
 * Where we operate: the market explorer (v1, December 2026). Five markets as tabs; choosing one
 * lights its part of the dot map, raises its places, and draws the route its work travels: from
 * Bengaluru to the other centres for India, and from the office back to India everywhere else,
 * because every market is delivered from our centres in India. Clicking a place on the map
 * chooses its market too.
 *
 * Every panel is in the page's HTML; the tabs only show one at a time. Under reduced motion the
 * map changes state without movement. The map itself is decorative: the panel carries the facts.
 */
export function MarketExplorer({
  markets,
  pins,
  cols,
  rows,
  hex,
  aspect,
  labels,
}: {
  markets: ExplorerMarket[];
  pins: ExplorerPin[];
  cols: number;
  rows: number;
  hex: string;
  aspect: number;
  labels: { entity: string; delivery: string; residency: string; proof: string; tabs: string };
}) {
  const [active, setActive] = useState(markets[0].code);
  const activeRef = useRef(active);
  const changedAt = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (code: string) => {
    if (code === activeRef.current) return;
    activeRef.current = code;
    changedAt.current = performance.now();
    setActive(code);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, n: number) => {
    const last = markets.length - 1;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? n === last
          ? 0
          : n + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? n === 0
            ? last
            : n - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(markets[to].code);
    tabRefs.current[to]?.focus();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hq = pins.find((p) => p.city === "Bengaluru") ?? pins[0];

    // decode the land
    const dots: { x: number; y: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (!((parseInt(hex[i >> 2], 16) >> (3 - (i & 3))) & 1)) continue;
        dots.push({ x: (c + 0.5 + (r % 2) * 0.5) / cols, y: (r + 0.5) / rows });
      }
    }
    // how strongly each dot belongs to each market: a soft pool of light around its places
    const glow: Record<string, Float32Array> = {};
    for (const m of markets) {
      const own = pins.filter((p) => p.market === m.code);
      const g = new Float32Array(dots.length);
      dots.forEach((d, k) => {
        let best = Infinity;
        for (const p of own) best = Math.min(best, Math.hypot((d.x - p.x) * aspect, d.y - p.y));
        g[k] = Math.max(0, 1 - best / (m.code === "in" ? 0.2 : 0.11));
      });
      glow[m.code] = g;
    }
    const routesFor = (code: string) =>
      code === "in"
        ? pins.filter((p) => p.market === "in" && p !== hq).map((p) => ({ a: hq, b: p }))
        : pins.filter((p) => p.market === code).map((p) => ({ a: p, b: hq }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    let prev = activeRef.current;
    let shown = activeRef.current;
    let fadeFrom = 0;
    let hover: ExplorerPin | null = null;

    const curve = (a: ExplorerPin, b: ExplorerPin) => {
      const ax = a.x * w;
      const ay = a.y * h;
      const bx = b.x * w;
      const by = b.y * h;
      const len = Math.hypot(bx - ax, by - ay);
      return { ax, ay, bx, by, cx: (ax + bx) / 2, cy: (ay + by) / 2 - len * 0.3 };
    };
    const at = (q: ReturnType<typeof curve>, s: number) => {
      const u = 1 - s;
      return { x: u * u * q.ax + 2 * u * s * q.cx + s * s * q.bx, y: u * u * q.ay + 2 * u * s * q.cy + s * s * q.by };
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (activeRef.current !== shown) {
        prev = shown;
        shown = activeRef.current;
        fadeFrom = now;
      }
      const since = reduce ? 99 : (now - fadeFrom) / 1000;
      const mix = Math.min(1, since / 0.5);
      const e = 1 - Math.pow(1 - mix, 3);
      const gNew = glow[shown];
      const gOld = glow[prev];
      const r = Math.max(1, Math.min(2.4, w / cols / 3.3));

      // the land, with the chosen market lit
      for (let k = 0; k < dots.length; k++) {
        const lit = gOld[k] * (1 - e) + gNew[k] * e;
        const a = 0.2 + lit * 0.62;
        ctx.fillStyle =
          lit > 0.02 ? `rgba(${148 + lit * 60},${184 + lit * 24},${208 - lit * 30},${a})` : `rgba(148,184,208,0.2)`;
        ctx.beginPath();
        ctx.arc(dots[k].x * w, dots[k].y * h, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // the routes the chosen market's work travels
      const routes = routesFor(shown);
      const grow = reduce ? 1 : Math.min(1, Math.max(0, (since - 0.15) / 0.8));
      const ge = 1 - Math.pow(1 - grow, 3);
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = "rgba(236,214,170,0.6)";
      for (const route of routes) {
        const q = curve(route.a, route.b);
        ctx.beginPath();
        ctx.moveTo(q.ax, q.ay);
        for (let n = 1; n <= 48; n++) {
          const pt = at(q, (n / 48) * ge);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      if (!reduce && grow >= 1) {
        const cycle = ((now / 1000) % 2.2) / 2.2;
        for (const route of routes) {
          const pt = at(curve(route.a, route.b), 1 - Math.pow(1 - cycle, 2));
          const a = Math.sin(cycle * Math.PI);
          const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 9);
          g.addColorStop(0, `rgba(255,244,220,${0.95 * a})`);
          g.addColorStop(1, "rgba(236,214,170,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // the places: the chosen market's raised, the rest quiet
      for (const p of pins) {
        const mine = p.market === shown;
        const was = p.market === prev && prev !== shown;
        const k = mine ? e : was ? 1 - e : 0;
        const x = p.x * w;
        const y = p.y * h;
        const centre = p.kind === "centre";
        const size = 2.6 + k * 2.2 + (hover === p ? 1.2 : 0);
        ctx.fillStyle = centre ? `rgba(236,214,170,${0.5 + 0.5 * k})` : `rgba(255,255,255,${0.45 + 0.55 * k})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      // the headquarters keeps a slow ring
      if (!reduce) {
        const pulse = ((now / 1000) % 2.8) / 2.8;
        ctx.strokeStyle = `rgba(236,214,170,${0.55 * (1 - pulse)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(hq.x * w, hq.y * h, 6 + pulse * 22, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw(performance.now());
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // a place on the map chooses its market
    const pick = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      let best: ExplorerPin | null = null;
      let bestD = 22;
      for (const p of pins) {
        const d = Math.hypot(p.x * w - x, p.y * h - y);
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      return best;
    };
    const onMove = (ev: PointerEvent) => {
      hover = pick(ev);
      canvas.style.cursor = hover ? "pointer" : "";
      if (reduce) draw(performance.now());
    };
    const onClick = (ev: PointerEvent) => {
      const p = pick(ev);
      if (p) choose(p.market);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onClick);

    let raf = 0;
    let visible = false;
    const frame = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    // under reduced motion there is no loop: redraw once whenever the choice changes
    const watch = reduce ? window.setInterval(() => activeRef.current !== shown && draw(performance.now()), 120) : 0;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (reduce) return;
      if (visible) start();
      else stop();
    });
    io.observe(box);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      if (watch) window.clearInterval(watch);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onClick);
      document.removeEventListener("visibilitychange", onVis);
    };
    // the scene is built once; the chosen market is read from a ref each frame
  }, [cols, rows, hex, aspect, pins, markets]);

  return (
    <div className="as-explorer">
      <div className="as-explorer__side">
        <div role="tablist" aria-label={labels.tabs} className="as-tabs">
          {markets.map((m, n) => (
            <button
              key={m.code}
              ref={(el) => {
                tabRefs.current[n] = el;
              }}
              type="button"
              role="tab"
              id={`as-tab-${m.code}`}
              aria-selected={active === m.code}
              aria-controls={`as-panel-${m.code}`}
              tabIndex={active === m.code ? 0 : -1}
              className="as-tab"
              onClick={() => choose(m.code)}
              onKeyDown={(e) => onKey(e, n)}
            >
              {m.name}
            </button>
          ))}
        </div>
        {markets.map((m) => (
          <div
            key={m.code}
            role="tabpanel"
            id={`as-panel-${m.code}`}
            aria-labelledby={`as-tab-${m.code}`}
            hidden={active !== m.code}
            className="as-panel"
          >
            <h3 className="as-panel__name">{m.name}</h3>
            <p className="as-panel__lead">{m.lead}</p>
            <dl className="as-panel__rows">
              <div>
                <dt>{labels.entity}</dt>
                <dd>{m.entity}</dd>
              </div>
              <div>
                <dt>{labels.delivery}</dt>
                <dd>{m.delivery}</dd>
              </div>
              <div>
                <dt>{labels.residency}</dt>
                <dd>{m.residency}</dd>
              </div>
              {m.proof ? (
                <div>
                  <dt>{labels.proof}</dt>
                  <dd>{m.proof}</dd>
                </div>
              ) : null}
            </dl>
            {m.href ? (
              <Link href={m.href} className="as-link">
                {m.linkLabel}
                <span className="sv-arrow" aria-hidden>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </span>
              </Link>
            ) : null}
          </div>
        ))}
      </div>
      <div
        ref={wrapRef}
        className="as-explorer__map"
        style={{ aspectRatio: String(aspect) } as CSSProperties}
        aria-hidden
      >
        <canvas ref={canvasRef} className="av-map__canvas" />
        {pins.map((p) => {
          const show = p.market === active || (active !== "in" && p.city === "Bengaluru");
          return (
            <span
              key={p.city}
              className={`av-map__label av-map__label--${p.kind} as-explorer__label`}
              data-show={show}
              data-side={
                p.city === "Delhi NCR" || p.city === "Dubai" ? "above" : p.city === "Hyderabad" ? "left" : "right"
              }
              style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` } as CSSProperties}
            >
              {p.city}
            </span>
          );
        })}
      </div>
    </div>
  );
}
