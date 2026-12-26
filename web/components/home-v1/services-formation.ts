/**
 * "Our services" formation (owner, 20 Dec 2026: one continuous element that changes as you scroll,
 * in place of the three pillar pictures).
 *
 * One object, drawn on one canvas: 112 half-square triangles, the piece the In2IT logo mark is
 * made of (four of them in a 2x2 grid, right angle at the top right). The same pieces rearrange
 * for each pillar and never leave the screen, so the visitor watches one thing change shape:
 *
 * - Advisory: a flat field, seen from above, with a sand route stepping up across it to the logo
 *   mark standing at the far end (a plan, and where it leads).
 * - Enterprise Systems: the field's three bands fold in and lift into three stacked layers, the
 *   mark lying on the top one (the core systems a business runs on).
 * - Digital, Data & AI: the stack turns upright into three sheets, the pieces loosening into a
 *   field of points of many sizes, some crossing between sheets, the mark on the front sheet.
 *
 * Flat tones only (no glows, gradients or connecting lines: owner, Dec 2026), shaded per face from
 * one fixed light the way Stripe's Connect cubes are, so the form reads in depth. The four mark
 * pieces are the thread through all three states.
 *
 * No dependencies and no React: a pure function of two numbers, `enter` (0 scattered, 1 formed)
 * and `chapter` (0 Advisory, 1 Enterprise Systems, 2 Digital, Data & AI, continuous in between),
 * so it scrubs both ways and the caller decides how those follow the scroll.
 */

type V3 = [number, number, number];
type RGB = [number, number, number];
type Pose = { p: V3; r: V3; s: number; c: RGB; a: number; la: number };

const PI = Math.PI;
const NAVY: RGB = [13, 33, 73];
const PALE: RGB = [148, 184, 208]; // #94B8D0
const LIGHT: RGB = [163, 203, 230]; // #A3CBE6
const SAND: RGB = [236, 214, 170]; // #ECD6AA
const WHITE: RGB = [247, 248, 250];

const GRID = 108; // 12 x 9 field = three 6 x 6 layers
const MARK = 4;
export const PIECES = GRID + MARK;

/* ------------------------------------------------------------------ maths */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // in-out cubic
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** R = Ry * Rx * Rz applied to v: spin in the piece's own plane, then tilt, then turn */
function rotate(v: V3, r: V3): V3 {
  let [x, y, z] = v;
  let c = Math.cos(r[2]),
    s = Math.sin(r[2]);
  [x, y] = [x * c - y * s, x * s + y * c];
  c = Math.cos(r[0]);
  s = Math.sin(r[0]);
  [y, z] = [y * c - z * s, y * s + z * c];
  c = Math.cos(r[1]);
  s = Math.sin(r[1]);
  [x, z] = [x * c + z * s, -x * s + z * c];
  return [x, y, z];
}
/** a point at (lx, ly) on a plane through `o`, oriented by `r` */
function onPlane(o: V3, r: V3, lx: number, ly: number): V3 {
  const d = rotate([lx, ly, 0], r);
  return [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
}

/* ------------------------------------------------------------------ the four poses */
const FLAT: V3 = [-PI / 2, 0, 0];
const SHEET: V3 = [0, PI / 2, 0];
const A_SP = 0.9; // field cell
const B_SP = 0.95; // layer cell
const B_Y = [1.55, 0, -1.55]; // layers, top to bottom
const C_X = [3.2, 0, -3.2]; // sheets, front to back (the camera sits on +x)
const C_Z = [-0.6, 0, 0.6];
const C_Y = 0.15;
const C_MARK: V3 = [C_X[0] + 0.35, C_Y + 0.35, C_Z[0] - 0.6]; // the mark on the front sheet
const STREAMS: [number, number][] = [
  [-2.2, 1.9],
  [-1.1, -1.7],
  [0.4, 2.1],
  [1.6, -0.6],
  [-2.4, -0.2],
]; // where the streams leave the back sheet (sheet coordinates)
const ROUTE: [number, number][] = [
  [1, 7], [2, 7], [2, 6], [3, 6], [4, 6], [4, 5], [5, 5],
  [6, 5], [6, 4], [7, 4], [7, 3], [8, 3], [9, 3], [9, 2],
]; // prettier-ignore
const MARK_OFF: [number, number][] = [
  [-1, 1],
  [1, 1],
  [-1, -1],
  [1, -1],
];

type Build = {
  poses: Pose[][]; // [state][piece]: 0 scattered, 1 Advisory, 2 Enterprise Systems, 3 DDAI
  stagger: number[][]; // [transition][piece] in 0..1: scattered>A, A>B, B>C
  lift: number[]; // arc height of each piece's flight
  frames: V3[][][]; // [state][frame][corner]
  cams: Cam[];
};

let built: Build | null = null;

function build(): Build {
  const rand = rng(20261220);
  const scattered: Pose[] = [];
  const A: Pose[] = [];
  const B: Pose[] = [];
  const C: Pose[] = [];
  const s0: number[] = [];
  const s1: number[] = [];
  const s2: number[] = [];
  const lift: number[] = [];

  const route = new Map(ROUTE.map(([c, r], i) => [`${c},${r}`, i]));
  const lit = new Set<number>();
  while (lit.size < 9) lit.add(Math.floor(rand() * GRID));

  for (let i = 0; i < GRID; i++) {
    // Advisory: the 12 x 9 field, row 0 at the back
    const c = i % 12;
    const r = Math.floor(i / 12);
    const ri = route.get(`${c},${r}`);
    const onRoute = ri !== undefined;
    const ap = onPlane([0, 0, 0], FLAT, (c - 5.5) * A_SP, (4 - r) * A_SP);
    if (onRoute) ap[1] = 0.06 + ri * 0.075; // the route climbs as it goes
    A.push({
      p: ap,
      r: FLAT,
      s: 0.74,
      c: onRoute ? SAND : PALE,
      a: onRoute ? 0.9 : 0.1,
      la: onRoute ? 0 : 0.3,
    });

    // Enterprise Systems: each band of three rows folds in to a 6 x 6 layer
    const k = Math.floor(r / 3);
    const bc = Math.floor(c / 2);
    const br = (r % 3) * 2 + (c % 2);
    const bOrigin: V3 = [0, B_Y[k], 0];
    B.push({
      p: onPlane(bOrigin, FLAT, (bc - 2.5) * B_SP, (2.5 - br) * B_SP),
      r: FLAT,
      s: 0.8,
      c: lit.has(i) ? LIGHT : PALE,
      a: lit.has(i) ? 0.6 : 0.13,
      la: lit.has(i) ? 0 : 0.34,
    });

    // DDAI: each layer turns upright into a sheet. The back sheet keeps the grid (the raw
    // material); the middle one loosens into points of many sizes; the front layer's pieces run
    // in five streams from the grid into the mark, smaller and brighter as they near it.
    if (k === 0) {
      const stream = i % 5;
      const step = Math.floor(i / 5); // 0..7 along the stream
      const f = 0.16 + (step / 7) * 0.74 + (rand() - 0.5) * 0.05;
      const src = onPlane([C_X[2], C_Y, C_Z[2]], SHEET, STREAMS[stream][0], STREAMS[stream][1]);
      C.push({
        p: [mix(src[0], C_MARK[0], f), mix(src[1], C_MARK[1], f), mix(src[2], C_MARK[2], f)],
        r: SHEET,
        s: mix(0.34, 0.16, f),
        c: WHITE,
        a: mix(0.3, 0.92, f),
        la: 0,
      });
    } else {
      const bright = k === 1 && rand() < 0.2;
      const loose = k === 1 ? 0.4 : 0;
      C.push({
        p: onPlane(
          [C_X[k], C_Y, C_Z[k]],
          SHEET,
          (bc - 2.5) * 0.98 + (rand() - 0.5) * loose,
          (2.5 - br) * 0.84 + (rand() - 0.5) * loose,
        ),
        r: [SHEET[0], SHEET[1], k === 1 && rand() < 0.5 ? PI : 0],
        s: k === 2 ? 0.44 : 0.22 + Math.pow(rand(), 1.3) * 0.42,
        c: bright ? WHITE : LIGHT,
        a: bright ? 0.8 : k === 2 ? 0.36 : 0.2 + rand() * 0.3,
        la: bright ? 0 : 0.14,
      });
    }

    // before the section arrives: pieces loose in a wide shell around the field
    const th = rand() * PI * 2;
    const ph = Math.acos(2 * rand() - 1);
    const rad = 6.5 + rand() * 2.5;
    scattered.push({
      p: [rad * Math.sin(ph) * Math.cos(th), rad * Math.cos(ph) * 0.6 + 1, rad * Math.sin(ph) * Math.sin(th)],
      r: [rand() * PI * 2, rand() * PI * 2, rand() * PI * 2],
      s: 0.4,
      c: PALE,
      a: 0,
      la: 0,
    });

    // stagger: the field fills from the route's start; the fold sweeps band by band, left to
    // right; the turn runs layer by layer, top first
    s0.push(clamp(Math.hypot(c - 1, r - 7) / 12));
    s1.push(clamp(k * 0.32 + (c / 11) * 0.36 + rand() * 0.12));
    s2.push(clamp(k * 0.34 + (br / 5) * 0.3 + rand() * 0.08));
    lift.push(0.5 + rand() * 0.7);
  }

  // the mark: the thread through all three states
  const aMarkO: V3 = [4.2, 1.7, -2.6];
  const aMarkR: V3 = [-0.45, -0.36, 0]; // upright, leaning back to face the Advisory camera
  const bMarkO: V3 = [0, B_Y[0] + 0.32, 0];
  const cMarkO = C_MARK;
  for (let j = 0; j < MARK; j++) {
    const [ox, oy] = MARK_OFF[j];
    A.push({ p: onPlane(aMarkO, aMarkR, ox * 0.5, oy * 0.5), r: aMarkR, s: 0.9, c: WHITE, a: 0.96, la: 0 });
    B.push({ p: onPlane(bMarkO, FLAT, ox * 0.5, oy * 0.5), r: FLAT, s: 0.88, c: WHITE, a: 0.96, la: 0 });
    C.push({ p: onPlane(cMarkO, SHEET, ox * 0.6, oy * 0.6), r: SHEET, s: 1.06, c: WHITE, a: 0.96, la: 0 });
    scattered.push({ p: [aMarkO[0], aMarkO[1] + 3, aMarkO[2]], r: aMarkR, s: 0.4, c: WHITE, a: 0, la: 0 });
    s0.push(1);
    s1.push(0.5);
    s2.push(0.45);
    lift.push(0.6);
  }

  // hairline outlines: in the field, the three bands; then the three layers; then the sheets
  const rect = (o: V3, r: V3, hw: number, hh: number): V3[] => [
    onPlane(o, r, -hw, hh),
    onPlane(o, r, hw, hh),
    onPlane(o, r, hw, -hh),
    onPlane(o, r, -hw, -hh),
  ];
  const fA = [0, 1, 2].map((k) => rect([0, 0, (3 * k + 1 - 4) * A_SP], FLAT, 6 * A_SP, 1.5 * A_SP));
  const fB = [0, 1, 2].map((k) => rect([0, B_Y[k], 0], FLAT, 3 * B_SP + 0.12, 3 * B_SP + 0.12));
  const fC = [0, 1, 2].map((k) => rect([C_X[k], C_Y, C_Z[k]], SHEET, 3.2, 2.85));
  const fS = fA.map((f) => f.map((p) => [p[0], p[1] + 3, p[2]] as V3));

  return {
    poses: [scattered, A, B, C],
    stagger: [s0, s1, s2],
    lift,
    frames: [fS, fA, fB, fC],
    cams: [
      { yaw: -0.42, pitch: 0.86, dist: 17.5, ty: 0.4 },
      { yaw: -0.36, pitch: 0.84, dist: 16.5, ty: 0.3 },
      { yaw: 0.6, pitch: 0.5, dist: 14, ty: 0 },
      { yaw: 0.8, pitch: 0.16, dist: 13.4, ty: 0.15 },
    ],
  };
}

/* ------------------------------------------------------------------ drawing */
const LOCAL: V3[] = [
  [-0.5, 0.5, 0],
  [0.5, 0.5, 0],
  [0.5, -0.5, 0],
]; // the logo's piece: right angle at the top right
const LIGHT_DIR: V3 = (() => {
  const v: V3 = [0.35, 0.9, 0.5];
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
})();
const STAGGER_SPREAD = 0.45;
const OUTLINE = [0, 0.14, 0.4, 0.3]; // outline strength in each pose

/** where one piece is, between two poses, at overall progress t of that change */
function between(a: Pose, b: Pose, t: number, delay: number, lift: number): Pose {
  const u = ease(clamp((t - delay * STAGGER_SPREAD) / (1 - STAGGER_SPREAD)));
  const arc = Math.sin(PI * u) * lift;
  return {
    p: [mix(a.p[0], b.p[0], u), mix(a.p[1], b.p[1], u) + arc, mix(a.p[2], b.p[2], u)],
    r: [mix(a.r[0], b.r[0], u), mix(a.r[1], b.r[1], u), mix(a.r[2], b.r[2], u)],
    s: mix(a.s, b.s, u),
    c: [mix(a.c[0], b.c[0], u), mix(a.c[1], b.c[1], u), mix(a.c[2], b.c[2], u)],
    a: mix(a.a, b.a, u),
    la: mix(a.la, b.la, u),
  };
}

/**
 * The morph windows on the chapter axis: each change runs across the middle 60% of the scroll
 * between two pillars, so each pillar's form holds, whole, while its words are read.
 */
function chapterSpan(chapter: number): { from: number; t: number } {
  const x = clamp(chapter, 0, 2);
  const from = Math.min(1, Math.floor(x));
  const f = x - from;
  return { from, t: clamp((f - 0.2) / 0.6) };
}

type Tri = { z: number; pts: number[]; fill: string; line: string | null };
type Cam = { yaw: number; pitch: number; dist: number; ty: number };
type View = (p: V3) => [number, number, number];

/** a perspective camera orbiting the origin: returns x/z, y/z (focal 1) and depth */
function camera({ yaw, pitch, dist, ty }: Cam): View {
  const cp = Math.cos(pitch);
  const eye: V3 = [dist * Math.sin(yaw) * cp, ty + dist * Math.sin(pitch), dist * Math.cos(yaw) * cp];
  const fl = Math.hypot(eye[0], eye[1] - ty, eye[2]);
  const fwd: V3 = [-eye[0] / fl, (ty - eye[1]) / fl, -eye[2] / fl];
  const rl = Math.hypot(fwd[0], fwd[2]) || 1;
  const right: V3 = [-fwd[2] / rl, 0, fwd[0] / rl]; // fwd x world up
  const up: V3 = [
    right[1] * fwd[2] - right[2] * fwd[1],
    right[2] * fwd[0] - right[0] * fwd[2],
    right[0] * fwd[1] - right[1] * fwd[0],
  ];
  return (p) => {
    const dx = p[0] - eye[0];
    const dy = p[1] - eye[1];
    const dz = p[2] - eye[2];
    const vz = Math.max(0.1, dx * fwd[0] + dy * fwd[1] + dz * fwd[2]);
    return [(dx * right[0] + dy * right[1] + dz * right[2]) / vz, (dx * up[0] + dy * up[1] + dz * up[2]) / vz, vz];
  };
}

/** each pose framed to fill the canvas (cached per aspect ratio): scale and centre */
type Fit = { s: number; x: number; y: number };
const fits = new Map<string, Fit[]>();
function fitFor(b: Build, w: number, h: number): Fit[] {
  const key = (w / h).toFixed(2);
  const hit = fits.get(key);
  if (hit) return hit;
  const out = [1, 1, 2, 3].map((state) => {
    const view = camera(b.cams[state]);
    let x0 = Infinity,
      x1 = -Infinity,
      y0 = Infinity,
      y1 = -Infinity;
    const add = (p: V3) => {
      const [x, y] = view(p);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    };
    b.poses[state].forEach((pose) => LOCAL.forEach((v) => add(onPlane(pose.p, pose.r, v[0] * pose.s, v[1] * pose.s))));
    b.frames[state].forEach((f) => f.forEach(add));
    const s = Math.min((w * 0.94) / (x1 - x0), (h * 0.9) / (y1 - y0));
    return { s, x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
  });
  fits.set(key, out);
  return out;
}

/**
 * Draw the formation into a 2D context sized w x h CSS pixels (the caller applies the device
 * pixel ratio with setTransform). `enter` 0..1, `chapter` 0..2.
 */
export function drawFormation(ctx: CanvasRenderingContext2D, w: number, h: number, enter: number, chapter: number) {
  const B = (built ??= build());
  const { from, t } = chapterSpan(chapter);
  const e = clamp(enter);
  const g = ease(t); // camera, framing and outlines move as one, without stagger
  const sa = e < 1 ? 0 : from + 1; // the two poses in play
  const sb = e < 1 ? 1 : from + 2;
  const k = e < 1 ? ease(e) : g;

  // camera: arrive, then follow the chapter; a slow turn rides on top, so the object is never
  // quite still while the page moves
  const c0 = B.cams[sa];
  const c1 = B.cams[sb];
  const drift = (clamp(chapter, 0, 2) - 1) * 0.08 - (1 - e) * 0.3;
  const view = camera({
    yaw: mix(c0.yaw, c1.yaw, k) + drift,
    pitch: mix(c0.pitch, c1.pitch, k),
    dist: mix(c0.dist, c1.dist, k),
    ty: mix(c0.ty, c1.ty, k),
  });
  const fit = fitFor(B, w, h);
  const f0 = fit[sa];
  const f1 = fit[sb];
  const S = mix(f0.s, f1.s, k);
  const ox = mix(f0.x, f1.x, k);
  const oy = mix(f0.y, f1.y, k);
  const project = (p: V3): [number, number, number] => {
    const [x, y, z] = view(p);
    return [w / 2 + (x - ox) * S, h / 2 - (y - oy) * S, z];
  };

  ctx.clearRect(0, 0, w, h);
  ctx.lineJoin = "round";
  ctx.lineWidth = 1;

  // outlines first: they sit behind everything
  const fa = B.frames[sa];
  const fb = B.frames[sb];
  const outlineAlpha = mix(OUTLINE[sa], OUTLINE[sb], k);
  if (outlineAlpha > 0.005) {
    ctx.strokeStyle = `rgba(${PALE[0]},${PALE[1]},${PALE[2]},${outlineAlpha.toFixed(3)})`;
    for (let f = 0; f < 3; f++) {
      ctx.beginPath();
      for (let j = 0; j < 4; j++) {
        const a = fa[f][j];
        const b = fb[f][j];
        const [x, y] = project([mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]);
        if (j) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  // pieces, sorted far to near
  const tris: Tri[] = [];
  for (let i = 0; i < PIECES; i++) {
    const pose =
      e < 1
        ? between(B.poses[0][i], B.poses[1][i], e, B.stagger[0][i], B.lift[i] * 0.4)
        : between(B.poses[sa][i], B.poses[sb][i], t, B.stagger[sa][i], B.lift[i]);
    if (pose.a < 0.004 && pose.la < 0.004) continue;
    const pts: number[] = [];
    let z = 0;
    for (const v of LOCAL) {
      const [x, y, vz] = project(onPlane(pose.p, pose.r, v[0] * pose.s, v[1] * pose.s));
      pts.push(x, y);
      z += vz;
    }
    // flat shading from one fixed light, both faces lit
    const n = rotate([0, 0, 1], pose.r);
    const lum =
      (pose.a > 0.9 ? 0.93 : 0.76) +
      (pose.a > 0.9 ? 0.07 : 0.24) * Math.abs(n[0] * LIGHT_DIR[0] + n[1] * LIGHT_DIR[1] + n[2] * LIGHT_DIR[2]);
    // faint pieces are mixed toward the ground, not made see-through, so overlaps stay clean
    const col = pose.c.map((ch, ci) => Math.round(mix(NAVY[ci], Math.min(255, ch * lum), clamp(pose.a))));
    tris.push({
      z: z / 3,
      pts,
      fill: `rgb(${col[0]},${col[1]},${col[2]})`,
      line: pose.la > 0.01 ? `rgba(${PALE[0]},${PALE[1]},${PALE[2]},${pose.la.toFixed(3)})` : null,
    });
  }
  tris.sort((a, b) => b.z - a.z);
  // Consecutive pieces of the same tone go down as one path (one fill, one stroke): a flat layer
  // is a few calls in place of a hundred. Pieces in a run share a plane, so none overlaps another.
  let i = 0;
  while (i < tris.length) {
    const { fill, line } = tris[i];
    ctx.beginPath();
    let j = i;
    for (; j < tris.length && tris[j].fill === fill && tris[j].line === line; j++) {
      const p = tris[j].pts;
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(p[2], p[3]);
      ctx.lineTo(p[4], p[5]);
      ctx.closePath();
    }
    ctx.fillStyle = fill;
    ctx.fill();
    if (line) {
      ctx.strokeStyle = line;
      ctx.stroke();
    }
    i = j;
  }
}
