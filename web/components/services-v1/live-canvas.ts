"use client";

import { useEffect, type RefObject } from "react";

/**
 * The shared engine behind the live pillar heroes (December 2026): a 2D canvas, a small
 * perspective camera, glow sprites, and one animation loop that pauses off screen and in
 * background tabs, follows the pointer gently, and draws one settled frame under reduced motion.
 * Each hero supplies a scene: what moves (step) and how it is drawn (draw).
 */

export type V3 = { x: number; y: number; z: number };
export type Pointer = { x: number; y: number };

export type LiveScene = {
  /** Called with the canvas size in CSS pixels whenever it changes. */
  resize(w: number, h: number): void;
  /** Advance the scene by dt milliseconds; time is the running clock, pointer is eased to -1..1. */
  step(dt: number, time: number, pointer: Pointer): void;
  /** Draw a frame; the context is already scaled for the device and cleared. */
  draw(ctx: CanvasRenderingContext2D): void;
};

/** A soft round light, drawn once and stamped wherever a glow is needed. */
export function glowSprite(rgb: string) {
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

export const lerp3 = (a: V3, b: V3, t: number): V3 => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  z: a.z + (b.z - a.z) * t,
});

export const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * A camera that turns the scene by yaw (around the vertical axis) and pitch, then projects with
 * a gentle perspective. Output is proportional to `unit`, so a scene can be fitted to its canvas.
 */
export function camera(distance = 8) {
  const cam = { yaw: 0, pitch: 0, unit: 1, cx: 0, cy: 0 };
  const view = (p: V3) => {
    const cy = Math.cos(cam.yaw);
    const sy = Math.sin(cam.yaw);
    const cp = Math.cos(cam.pitch);
    const sp = Math.sin(cam.pitch);
    const x1 = p.x * cy - p.z * sy;
    const z1 = p.x * sy + p.z * cy;
    const y2 = p.y * cp - z1 * sp;
    const z2 = p.y * sp + z1 * cp;
    const s = distance / (distance + z2);
    return { x: x1 * s, y: -y2 * s, s, z: z2 };
  };
  const project = (p: V3) => {
    const q = view(p);
    return { x: cam.cx + q.x * cam.unit, y: cam.cy + q.y * cam.unit, s: q.s, z: q.z };
  };
  /** Fit the given points (at the current yaw and pitch) inside w by h, leaving a margin. */
  const fit = (points: V3[], w: number, h: number, margin = 0.9, bias = { x: 0.5, y: 0.5 }) => {
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    for (const p of points) {
      const q = view(p);
      x0 = Math.min(x0, q.x);
      x1 = Math.max(x1, q.x);
      y0 = Math.min(y0, q.y);
      y1 = Math.max(y1, q.y);
    }
    cam.unit = Math.min((w * margin) / (x1 - x0), (h * margin) / (y1 - y0));
    cam.cx = w * bias.x - (cam.unit * (x0 + x1)) / 2;
    cam.cy = h * bias.y - (cam.unit * (y0 + y1)) / 2;
  };
  return { cam, view, project, fit };
}

/** Run a scene on a canvas for the life of the component. */
export function useLiveCanvas(ref: RefObject<HTMLCanvasElement | null>, create: () => LiveScene) {
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = create();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let ready = false;

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      scene.draw(ctx);
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      scene.resize(w, h);
      // Resizing clears the canvas: draw again at once so it never flashes empty.
      if (ready) draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // The pointer, eased so the camera drifts rather than jumps.
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const hover = !reduce && window.matchMedia("(hover: hover)").matches;
    if (hover) window.addEventListener("pointermove", onPointer, { passive: true });

    // Warm up so the first frame is already alive.
    for (let i = 0, time = 0; i < 180; i++, time += 16) scene.step(16, time, pointer);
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
      const k = Math.min(1, dt / 600);
      pointer.x += (target.x - pointer.x) * k;
      pointer.y += (target.y - pointer.y) * k;
      scene.step(dt, now, pointer);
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
      if (hover) window.removeEventListener("pointermove", onPointer);
    };
  }, [ref, create]);
}
