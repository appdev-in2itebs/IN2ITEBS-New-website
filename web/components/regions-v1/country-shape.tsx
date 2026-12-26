import type { RegionTiles } from "@/content/region-tiles";

/** A country's tile outline as one flat SVG shape, for the links to the other country pages. */
export function CountryShape({ tiles }: { tiles: RegionTiles }) {
  const d: string[] = [];
  const corner = [
    (x: number, y: number) => `M${x} ${y}h1l-1 1z`,
    (x: number, y: number) => `M${x} ${y}h1v1z`,
    (x: number, y: number) => `M${x + 1} ${y}v1h-1z`,
    (x: number, y: number) => `M${x} ${y}l1 1h-1z`,
  ];
  tiles.rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === ".") continue;
      if (row[x] !== "#") {
        d.push(corner[Number(row[x]) - 1](x, y));
        continue;
      }
      const from = x;
      while (row[x + 1] === "#") x++;
      d.push(`M${from} ${y}h${x + 1 - from}v1h${from - x - 1}z`);
    }
  });
  return (
    <svg
      className="rg-shape"
      viewBox={`-0.5 -0.5 ${tiles.rows[0].length + 1} ${tiles.rows.length + 1}`}
      preserveAspectRatio="xMinYMax meet"
      shapeRendering="geometricPrecision"
      aria-hidden
    >
      <path d={d.join("")} />
    </svg>
  );
}
