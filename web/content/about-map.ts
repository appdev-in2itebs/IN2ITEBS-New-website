import { WORLD_LAND_PATH, WORLD_LAT, WORLD_VIEWBOX } from "./world-map";
import { aboutPlaces } from "./about-v1";

/**
 * The About map's dots, worked out on the server so the client never downloads the coastline.
 *
 * The land silhouette in world-map.ts is an equirectangular path (absolute M, relative l, z). A
 * scanline fill turns it into a dot grid over one window: Africa to South-East Asia, where every
 * office is. Rows alternate by half a step, so the dots sit in a hex pattern.
 */
export type MapWindow = { west: number; east: number; north: number; south: number };
export const MAP_WINDOW: MapWindow = { west: 8, east: 120, north: 38, south: -36 };
const STEP = 1.2; // degrees between dots

const toX = (lon: number) => ((lon + 180) / 360) * WORLD_VIEWBOX.width;
const toY = (lat: number) => ((WORLD_LAT.top - lat) / (WORLD_LAT.top - WORLD_LAT.bottom)) * WORLD_VIEWBOX.height;

type Edge = [number, number, number, number];

function edges(): Edge[] {
  const out: Edge[] = [];
  const re = /([MlLz])([^MlLz]*)/g;
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(WORLD_LAND_PATH))) {
    const nums = (m[2].match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
    if (m[1] === "M") {
      x = sx = nums[0];
      y = sy = nums[1];
      for (let i = 2; i + 1 < nums.length; i += 2) {
        out.push([x, y, nums[i], nums[i + 1]]);
        x = nums[i];
        y = nums[i + 1];
      }
    } else if (m[1] === "l" || m[1] === "L") {
      for (let i = 0; i + 1 < nums.length; i += 2) {
        const nx = m[1] === "l" ? x + nums[i] : nums[i];
        const ny = m[1] === "l" ? y + nums[i + 1] : nums[i + 1];
        out.push([x, y, nx, ny]);
        x = nx;
        y = ny;
      }
    } else {
      out.push([x, y, sx, sy]);
      x = sx;
      y = sy;
    }
  }
  return out;
}

type Dots = { cols: number; rows: number; hex: string; aspect: number };
const cache = new Map<string, Dots>();

/**
 * The dot grid, packed: `rows` by `cols` cells in a hex layout (odd rows shifted half a step), one
 * bit per cell, written as hex. About 1 KB in the page instead of a coordinate list.
 */
export function mapDots(win: MapWindow, step: number): Dots {
  const key = JSON.stringify([win, step]);
  const known = cache.get(key);
  if (known) return known;
  const x0 = toX(win.west);
  const x1 = toX(win.east);
  const y0 = toY(win.north);
  const y1 = toY(win.south);
  // x is not filtered: an edge left or right of the window still counts towards each row's parity
  const all = edges().filter(([, ay, , by]) => Math.max(ay, by) >= y0 && Math.min(ay, by) <= y1);
  const stepX = (step / 360) * WORLD_VIEWBOX.width;
  const stepY = stepX * 0.866;
  const cols = Math.floor((x1 - x0) / stepX);
  const rows = Math.floor((y1 - y0) / stepY);
  const bits: number[] = [];
  for (let r = 0; r < rows; r++) {
    const y = y0 + (r + 0.5) * stepY;
    const xs: number[] = [];
    for (const [ax, ay, bx, by] of all) {
      if (ay === by || y < Math.min(ay, by) || y >= Math.max(ay, by)) continue;
      xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let c = 0; c < cols; c++) {
      const x = x0 + (c + 0.5 + (r % 2) * 0.5) * stepX;
      let inside = false;
      for (const xi of xs) if (xi <= x) inside = !inside;
      bits.push(inside ? 1 : 0);
    }
  }
  while (bits.length % 4) bits.push(0);
  let hex = "";
  for (let i = 0; i < bits.length; i += 4)
    hex += ((bits[i] << 3) | (bits[i + 1] << 2) | (bits[i + 2] << 1) | bits[i + 3]).toString(16);
  const dots = { cols, rows, hex, aspect: (x1 - x0) / (y1 - y0) };
  cache.set(key, dots);
  return dots;
}

export const aboutMapDots = () => mapDots(MAP_WINDOW, STEP);

/** Each place as a fraction of the window. */
export function mapPins(win: MapWindow) {
  const x0 = toX(win.west);
  const x1 = toX(win.east);
  const y0 = toY(win.north);
  const y1 = toY(win.south);
  return aboutPlaces.map((p) => ({
    ...p,
    x: +((toX(p.lon) - x0) / (x1 - x0)).toFixed(4),
    y: +((toY(p.lat) - y0) / (y1 - y0)).toFixed(4),
  }));
}

export const aboutMapPins = () => mapPins(MAP_WINDOW);
