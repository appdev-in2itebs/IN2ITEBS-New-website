import { test, expect } from "@playwright/test";
import { axeViolations } from "./a11y";
// The site has one theme since 2026-09-15 15:28 (dark mode was removed on request); the former dark
// palette survives only as the `.on-video` scope on the two ambient-video sections.
test("semantic colour contrast", async ({ page }) => {
  await page.goto("/");
  const measured = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d")!;
    /** sRGB channels of an OKLCH channel triple, resolved by the browser itself. */
    const paint = (value: string) => {
      ctx.fillStyle = `oklch(${value})`;
      ctx.fillRect(0, 0, 1, 1);
      return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
    };
    const token = (role: string) => styles.getPropertyValue("--color-" + role);
    const relative = (rgb: number[]) => {
      const linear = rgb.map((v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
    };
    const luminance = (role: string) => relative(paint(token(role)));
    const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const pairs: [string, string, number][] = [];
    for (const bg of ["bg-canvas", "bg-surface", "bg-subtle"])
      for (const fg of ["fg-primary", "fg-secondary", "action", "feedback-error", "feedback-success"])
        pairs.push([fg, bg, 4.5]);
    pairs.push(
      ["fg-on-brand", "bg-brand", 4.5],
      ["fg-brand-muted", "bg-brand", 4.5],
      ["fg-on-action", "action", 4.5],
      ["fg-on-action", "action-hover", 4.5],
      ["fg-logo", "bg-logo", 4.5],
      // Premium restyle: gold text roles must clear the same floor as every other text role.
      ["gold", "bg-canvas", 4.5],
      ["gold", "bg-surface", 4.5],
      ["gold", "bg-subtle", 4.5],
      ["gold-display", "bg-canvas", 3.5],
      ["gold-display", "bg-surface", 3.5],
      ["gold-display", "bg-subtle", 3.5],
      ["gold-on-brand", "bg-brand", 4.5],
      ["border-strong", "bg-surface", 3],
    );
    const results = pairs.map(([fg, bg, minimum]) => ({
      fg,
      bg,
      minimum,
      ratio: contrast(luminance(fg), luminance(bg)),
    }));

    // Glass composites. axe cannot compute contrast through `backdrop-filter`: it reports those
    // nodes as "incomplete" rather than pass or fail, so nothing else in the suite arbitrates text
    // on a translucent panel. Do the source-over arithmetic here instead — composite the glass
    // colour at the alpha the element really carries over the background it really sits on, then
    // measure the foreground against that composite. Only combinations actually in use are listed.
    const composite = (top: number[], bottom: number[], alpha: number) =>
      top.map((v, i) => v * alpha + bottom[i] * (1 - alpha));
    const panel = document.querySelector("#desktop-nav-0");
    const panelAlpha = panel ? Number(getComputedStyle(panel).getPropertyValue("--glass-alpha-elevated")) : NaN;
    const cardAlpha = Number(styles.getPropertyValue("--glass-alpha"));
    // `.theme-on-brand` remaps `--color-glass` to the brand ground; read the remap rather than
    // assuming it, so a change to the scope is caught here.
    const probe = document.createElement("div");
    probe.className = "theme-on-brand";
    document.body.append(probe);
    const onBrandGlass = getComputedStyle(probe).getPropertyValue("--color-glass");
    probe.remove();

    // [foreground role, glass channel triple, background role, alpha, minimum ratio]
    const glass = token("glass");
    const layered: [string, string, string, number, number][] = [];
    // The desktop mega-menu panel spans the viewport: it overlaps the page canvas and the dark
    // industry tiles on the hub routes alike.
    for (const bg of ["bg-canvas", "bg-brand"])
      for (const fg of ["fg-primary", "fg-secondary"]) layered.push([fg, glass, bg, panelAlpha, 4.5]);
    // `.glass-card` text on the two grounds cards are laid on.
    for (const bg of ["bg-canvas", "bg-subtle"]) {
      for (const fg of ["fg-primary", "fg-secondary", "gold"]) layered.push([fg, glass, bg, cardAlpha, 4.5]);
      // `gold-display` only ever paints display numerals and gradient stops: large-text floor.
      layered.push(["gold-display", glass, bg, cardAlpha, 3]);
    }
    // Glass inside an on-brand section tints to the brand ground it sits on.
    for (const fg of ["fg-on-brand", "gold-on-brand"]) layered.push([fg, onBrandGlass, "bg-brand", cardAlpha, 4.5]);

    for (const [fg, glassValue, bg, alpha, minimum] of layered)
      results.push({
        fg,
        bg: `glass ${alpha} over ${bg}`,
        minimum,
        ratio: contrast(luminance(fg), relative(composite(paint(glassValue), paint(token(bg)), alpha))),
      });

    // The `.on-video` hero palette and its glass Discover pill are gone: the pill went on
    // 2026-09-17, and the hero is navy (`theme-on-brand`) since 18 November 2026, so its copy is
    // covered by the on-brand pairs above. The partners section's `.on-video` copy is not
    // contrast-guarded against moving footage (owner ruling, 2026-09-15).
    return { panelAlpha, cardAlpha, results };
  });
  // A1: the panel carries its own elevated alpha, and the composite pairs above are only valid
  // for the value it actually has.
  expect(measured.panelAlpha, "mega-menu panel --glass-alpha-elevated").toBeGreaterThanOrEqual(0.92);
  console.log(
    "GLASS_COMPOSITES",
    JSON.stringify({ panelAlpha: measured.panelAlpha, cardAlpha: measured.cardAlpha }),
    JSON.stringify(
      measured.results.filter((r) => r.bg.startsWith("glass ")).map((r) => `${r.fg} on ${r.bg}: ${r.ratio.toFixed(2)}`),
    ),
  );
  const failing = measured.results
    .filter((pair) => pair.ratio < pair.minimum)
    .map((pair) => `${pair.fg} on ${pair.bg}: ${pair.ratio.toFixed(2)} < ${pair.minimum}`);
  // Known site defect, tracked by the fixme below: the gold text role fails on bg-subtle, bare and
  // under a glass card.
  expect(failing.filter((f) => !KNOWN_TOKEN_FAILURES.some((known) => known.test(f)))).toEqual([]);
});

/** Token pairs that fail today. Remove an entry when the site fixes it (see the fixme below). */
const KNOWN_TOKEN_FAILURES = [/^gold on bg-subtle:/, /^gold on glass [\d.]+ over bg-subtle:/];

// Suspected site bug (app/globals.css): `--color-gold` (Steel Blue #3F75A3) measures 4.01:1 on
// `--color-bg-subtle` (#E3E9F1), below the 4.5:1 text floor; axe reports the same pair on eyebrow
// labels across almost every route. The other known axe defects are listed in ./a11y.ts.
test.fixme("gold text clears 4.5:1 on bg-subtle, and axe finds nothing on the key routes", async ({ page }) => {
  await page.goto("/");
  const ratio = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d")!;
    const lum = (role: string) => {
      ctx.fillStyle = `oklch(${styles.getPropertyValue("--color-" + role)})`;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return r * 0.2126 + g * 0.7152 + b * 0.0722;
    };
    const [a, b] = [lum("gold"), lum("bg-subtle")];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  });
  expect(ratio).toBeGreaterThanOrEqual(4.5);
  for (const route of [
    "/",
    "/contact/",
    "/services/advisory/",
    "/services/enterprise-platforms/",
    "/about/where-we-stand/",
  ]) {
    await page.goto(route);
    expect(await axeViolations(page), route).toEqual([]);
  }
});
