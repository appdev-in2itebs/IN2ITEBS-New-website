import type { RegionTiles } from "@/content/region-tiles";

/**
 * The country map (v1, December 2026): one canvas, one camera, four stops.
 *
 * 0 the whole country, its pieces settling into place; 1 close in on the office; 2 pulled back
 * until the delivery centres are in view, routes drawn between them; 3 the country again, its
 * border lit. The country is built from the half-square triangle of the logo mark, and the mark
 * itself stands on the office. The land around it is the dot map used on About.
 *
 * It is a real map at every zoom: tiles, dots and places all carry a longitude and latitude, and
 * only the camera moves. Flat tones, no glows or gradients (owner, Dec 2026).
 *
 * No React and no dependencies: a pure function of `enter` (0 to 1) and `stop` (0 to 3), so it
 * runs both ways and the caller decides how it follows the scroll.
 */

export type Dots = { cols: number; rows: number; hex: string };
export type Place = {
  city: string;
  lon: number;
  lat: number;
  /** The office the page is about, a place it works with, or another place inside the country. */
  role: "office" | "far" | "near";
  side: "left" | "right" | "above" | "below";
};
export type MapWindow = { west: number; east: number; north: number; south: number };
/** `window` is what the camera pulls back to; `land` is the wider area the dots cover. */
export type RegionMapData = { tiles: RegionTiles; window: MapWindow; land: MapWindow; dots: Dots; places: Place[] };

type Tile = { x: number; y: number; kind: number; tone: number; edge: boolean; d: number; r: number; mark: boolean };
export type Model = {
  tiles: Tile[];
  dots: [number, number][];
  cell: number;
  /** Country bounds in map units: x is longitude, y is latitude turned to run down the screen. */
  box: [number, number, number, number];
  office: [number, number];
  win: [number, number, number, number];
  /** Degrees between two dots of the land around. */
  step: number;
  places: Place[];
};
export type Label = { x: number; y: number; a: number };
type Cam = { x: number; y: number; s: number };

const TONES = ["#1d3c75", "#24487f", "#2e5a93", "#3f75a3"];
const SAND = "#ecd6aa";
const PALE = "#94b8d0";
const WHITE = "#f7f8fa";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 3);
/** a steady number in 0..1 for a cell */
const noise = (a: number, b: number) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

export function buildModel({ tiles: t, window: win, land: area, dots, places }: RegionMapData): Model {
  const tiles: Tile[] = [];
  const at = (r: number, c: number) => t.rows[r]?.[c] ?? ".";
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  const [oc, or] = t.office;
  let far = 0;
  t.rows.forEach((line, r) =>
    [...line].forEach((ch, c) => {
      if (ch === ".") return;
      const x = t.west + (c + 0.5) * t.cell;
      const y = -(t.north - (r + 0.5) * t.cell);
      const d = Math.hypot(c + 0.5 - oc, r + 0.5 - or);
      far = Math.max(far, d);
      const n = noise(c, r);
      tiles.push({
        x,
        y,
        kind: ch === "#" ? 0 : Number(ch),
        tone: n < 0.46 ? 0 : n < 0.8 ? 1 : n < 0.95 ? 2 : 3,
        edge: ch !== "#" || [at(r - 1, c), at(r + 1, c), at(r, c - 1), at(r, c + 1)].some((k) => k === "."),
        d,
        r: noise(r + 9, c + 4),
        mark: Math.abs(c + 0.5 - oc) < 1 && Math.abs(r + 0.5 - or) < 1,
      });
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }),
  );
  for (const tile of tiles) tile.d /= far;

  const land: [number, number][] = [];
  const sx = (area.east - area.west) / dots.cols;
  const sy = (area.north - area.south) / dots.rows;
  for (let r = 0; r < dots.rows; r++)
    for (let c = 0; c < dots.cols; c++) {
      const i = r * dots.cols + c;
      if (!((parseInt(dots.hex[i >> 2], 16) >> (3 - (i & 3))) & 1)) continue;
      const x = area.west + (c + 0.5 + (r % 2) * 0.5) * sx;
      const y = -(area.north - (r + 0.5) * sy);
      // the country's own ground is drawn in tiles
      if (at(Math.floor((t.north + y) / t.cell), Math.floor((x - t.west) / t.cell)) === ".") land.push([x, y]);
    }

  const h = t.cell / 2;
  return {
    tiles,
    dots: land,
    cell: t.cell,
    box: [x0 - h, y0 - h, x1 + h, y1 + h],
    office: [t.west + oc * t.cell, -(t.north - or * t.cell)],
    step: sx,
    win: [win.west, -win.north, win.east, -win.south],
    places,
  };
}

/** the four stops, framed for a canvas of w x h with its subject centred on (ax, ay) */
function stops(m: Model, w: number, h: number, wide: boolean): Cam[] {
  const [x0, y0, x1, y1] = m.box;
  const fit = (bw: number, bh: number, fw: number, fh: number) => Math.min((w * fw) / bw, (h * fh) / bh);
  const whole = { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
  const s = fit(x1 - x0, y1 - y0, wide ? 0.4 : 0.8, wide ? 0.68 : 0.8);
  const [wx0, wy0, wx1, wy1] = m.win;
  return [
    { ...whole, s },
    // half way from the country's middle to the office, so the land still fills the frame
    { x: mix(whole.x, m.office[0], 0.85), y: mix(whole.y, m.office[1], 0.85), s: s * 1.7 },
    { x: (wx0 + wx1) / 2, y: (wy0 + wy1) / 2, s: fit(wx1 - wx0, wy1 - wy0, wide ? 0.5 : 0.74, wide ? 0.72 : 0.8) },
    { ...whole, s },
  ];
}

/** each move runs across the middle of the scroll between two stops, so every stop holds still */
export function span(stop: number) {
  const x = clamp(stop, 0, 3);
  const from = Math.min(2, Math.floor(x));
  return { from, t: inOut(clamp((x - from - 0.16) / 0.68)) };
}

/** a zoom that keeps one point of the map still, so the move reads as one push of the camera */
function between(a: Cam, b: Cam, t: number): Cam {
  const s = Math.exp(mix(Math.log(a.s), Math.log(b.s), t));
  const f = Math.abs(Math.log(b.s / a.s)) < 0.02 ? t : (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s);
  return { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), s };
}

function piece(ctx: CanvasRenderingContext2D, x: number, y: number, h: number, kind: number) {
  // corners clockwise from the top left; a triangle leaves out the corner opposite its right angle
  if (kind !== 3) ctx.moveTo(x - h, y - h);
  if (kind === 3) ctx.moveTo(x + h, y - h);
  else if (kind !== 4) ctx.lineTo(x + h, y - h);
  if (kind !== 1) ctx.lineTo(x + h, y + h);
  if (kind !== 2) ctx.lineTo(x - h, y + h);
  ctx.closePath();
}

/**
 * Draws one frame and returns where each place's name goes, in CSS pixels. `ax` is where the
 * subject sits across the canvas (0 to 1). `run` is 0 to 1 while a piece travels each route.
 */
export function drawRegion(
  ctx: CanvasRenderingContext2D,
  m: Model,
  w: number,
  h: number,
  { enter, stop, ax, wide, run }: { enter: number; stop: number; ax: number; wide: boolean; run: number },
): Label[] {
  const cams = stops(m, w, h, wide);
  const { from, t } = span(stop);
  const cam = between(cams[from], cams[from + 1], t);
  const X = (x: number) => ax * w + (x - cam.x) * cam.s;
  const Y = (y: number) => h * (wide ? 0.52 : 0.5) + (y - cam.y) * cam.s;
  /** how far the frame is at a stop: 1 there, 0 at its neighbours */
  const near = (k: number) => (from === k ? 1 - t : from + 1 === k ? t : 0);
  const pulled = near(2);
  const border = near(3);

  ctx.clearRect(0, 0, w, h);

  // the land around, only once the frame is wide enough for dots to read as land
  const gap = m.step * cam.s;
  const landA = clamp((26 - gap) / 10) * enter;
  if (landA > 0.01) {
    ctx.globalAlpha = landA * 0.42;
    ctx.fillStyle = PALE;
    const r = clamp(gap / 6.4, 0.9, 2.4);
    ctx.beginPath();
    for (const [dx, dy] of m.dots) {
      const x = X(dx);
      const y = Y(dy);
      if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // the country: one path per tone, or one tile at a time while the pieces are still arriving
  const size = m.cell * cam.s;
  const half = (size - clamp(size * 0.06, 0.25, 1.75)) / 2;
  const seen = (x: number, y: number) => x > -size && x < w + size && y > -size && y < h + size;
  const lit = (tile: Tile) => tile.edge && border * 1.5 > tile.d * 0.5 + tile.r * 0.12 + 0.02;
  if (enter < 1) {
    for (const tile of m.tiles) {
      if (tile.mark) continue;
      const k = out(clamp((enter - tile.d * 0.5 - tile.r * 0.12) / 0.38));
      if (k <= 0) continue;
      const away = (1 - k) * size * (2.2 + tile.r * 2.6);
      const x = X(tile.x) + away * (tile.r - 0.3);
      const y = Y(tile.y) - away;
      if (!seen(x, y)) continue;
      ctx.globalAlpha = k;
      const inlay = tile.kind === 0 && tile.tone > 1;
      const s = half * (0.55 + 0.45 * k);
      ctx.fillStyle = TONES[inlay ? 0 : tile.tone];
      ctx.beginPath();
      piece(ctx, x, y, s, tile.kind);
      ctx.fill();
      if (!inlay) continue;
      ctx.fillStyle = TONES[tile.tone];
      ctx.beginPath();
      piece(ctx, x, y, s, 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else {
    TONES.forEach((fill, tone) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (const tile of m.tiles) {
        if (tile.mark || lit(tile)) continue;
        // a lighter whole tile is the logo's triangle laid on a dark one
        const inlay = tile.kind === 0 && tile.tone > 1;
        if (tile.tone !== tone && !(inlay && tone === 0)) continue;
        const x = X(tile.x);
        const y = Y(tile.y);
        if (seen(x, y)) piece(ctx, x, y, half, inlay && tone > 0 ? 2 : tile.kind);
      }
      ctx.fill();
    });
    if (border > 0) {
      ctx.fillStyle = SAND;
      ctx.beginPath();
      for (const tile of m.tiles) {
        if (tile.mark || !lit(tile)) continue;
        const x = X(tile.x);
        const y = Y(tile.y);
        // each lit piece turns over: it narrows to an edge and opens again in sand
        const k = clamp((border * 1.5 - (tile.d * 0.5 + tile.r * 0.12 + 0.02)) / 0.3);
        if (seen(x, y)) piece(ctx, x, y, half * (0.35 + 0.65 * out(k)), tile.kind);
      }
      ctx.fill();
    }
  }

  // routes, drawn out from the office as the frame pulls back
  const ox = X(m.office[0]);
  const oy = Y(m.office[1]);
  const farPlaces = m.places.filter((p) => p.role === "far");
  const draw = clamp((pulled - 0.45) / 0.55);
  if (draw > 0) {
    farPlaces.forEach((p, i) => {
      const e = out(clamp(draw * 1.35 - i * 0.09));
      if (e <= 0) return;
      const px = X(p.lon);
      const py = Y(-p.lat);
      const cx = (ox + px) / 2;
      const cy = (oy + py) / 2 - Math.hypot(px - ox, py - oy) * 0.24;
      const at = (s: number) => {
        const u = 1 - s;
        return [u * u * ox + 2 * u * s * cx + s * s * px, u * u * oy + 2 * u * s * cy + s * s * py];
      };
      ctx.strokeStyle = SAND;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      for (let n = 1; n <= 36; n++) {
        const [x, y] = at((n / 36) * e);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      // one piece of the mark travels the finished route, once
      const s = clamp(run * (1 + farPlaces.length * 0.18) - i * 0.18);
      if (draw === 1 && s > 0 && s < 1) {
        const [x, y] = at(inOut(s));
        ctx.globalAlpha = Math.sin(s * Math.PI);
        ctx.fillStyle = WHITE;
        ctx.beginPath();
        piece(ctx, x, y, 4, 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    });
  }

  // places: a point for each one named
  const labels = m.places.map((p) => {
    const a =
      p.role === "office"
        ? clamp((enter - 0.72) / 0.28) * (1 - border)
        : p.role === "far"
          ? clamp((draw - 0.55) / 0.45)
          : clamp((enter - 0.8) / 0.2) * clamp(near(0) + near(1) - 0.2);
    const x = X(p.lon);
    const y = Y(-p.lat);
    if (p.role !== "office" && a > 0) {
      ctx.globalAlpha = a;
      ctx.fillStyle = SAND;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    return p.role === "office" ? { x: ox, y: oy, a } : { x, y, a };
  });

  // the logo mark on the office: true to the map up close, never smaller than a readable point
  const k = out(clamp((enter - 0.55) / 0.35));
  if (k > 0) {
    const cell = Math.max(size, 9);
    const mh = (cell / 2) * 0.9 * k;
    ctx.fillStyle = WHITE;
    ctx.beginPath();
    for (const [dx, dy] of [
      [-0.5, -0.5],
      [0.5, -0.5],
      [-0.5, 0.5],
    ])
      piece(ctx, ox + dx * cell, oy + dy * cell, mh, 2);
    ctx.fill();
    ctx.fillStyle = SAND;
    ctx.beginPath();
    piece(ctx, ox + 0.5 * cell, oy + 0.5 * cell, mh, 2);
    ctx.fill();
  }
  // names clear the mark, whatever size it is
  const clear = Math.max(size, 9) + 8;
  return labels.map((l, i) => {
    const p = m.places[i];
    const gapTo = p.role === "office" ? clear : 12;
    return p.side === "above"
      ? { ...l, y: l.y - gapTo }
      : p.side === "below"
        ? { ...l, y: l.y + gapTo }
        : { ...l, x: l.x + (p.side === "left" ? -gapTo : gapTo) };
  });
}
