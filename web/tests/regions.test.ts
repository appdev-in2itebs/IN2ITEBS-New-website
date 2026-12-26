import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { arabicUae, arabicValidated, regionList, regionOfPath, regionPath } from "../content/regions";
import { regionTiles } from "../content/region-tiles";
import { COUNTRY_PAGES_NEW, COUNTRY_PAGES_SHOWN } from "../content/nav";
import { offices } from "../content/offices";
import { regions as formRegions } from "../content/site";

test("every region has a page, a real office and a search description Google will not cut", () => {
  for (const r of regionList) {
    assert.ok(existsSync(`app/${r.code}/page.tsx`), `app/${r.code}/page.tsx`);
    assert.ok(r.officeSlugs.length, r.name);
    for (const slug of r.officeSlugs)
      assert.ok(
        offices.some((o) => o.slug === slug),
        `${r.name}: office ${slug}`,
      );
    assert.ok(r.lead.length >= 70 && r.lead.length <= 160, `${r.name}: ${r.lead.length}`);
    if (r.formRegion)
      assert.ok(
        formRegions.some((f) => f.code === r.formRegion),
        `${r.name}: ${r.formRegion}`,
      );
  }
});

test("the header knows which region page it is on", () => {
  assert.equal(regionOfPath("/ke/"), "ke");
  assert.equal(regionOfPath("/ae/ar/"), "ae");
  assert.equal(regionOfPath("/about/markets/"), null);
  assert.equal(regionPath("za"), "/za/");
});

test("the Arabic UAE page is a draft until checked, and its English names keep their direction marks", () => {
  assert.ok(existsSync("app/ae/ar/page.tsx"));
  assert.equal(arabicValidated, false, "flip only after a native speaker has checked the text");
  for (const p of arabicUae.intro) {
    for (const name of ["IN2IT EB Solutions L.L.C.", "RISE with SAP", "SAP SuccessFactors"])
      if (p.includes(name)) assert.ok(p.includes(`⁦${name}⁩`), name);
  }
});

test("UAE and Singapore show no case studies until they are approved", () => {
  // Sudhansu, 4 Dec 2026: case studies for these regions go up only after internal approval.
  for (const code of ["ae", "sg"]) {
    const r = regionList.find((x) => x.code === code)!;
    assert.equal(r.caseStudies, false, `${r.name}: case studies need internal approval first`);
    assert.doesNotMatch(r.intro.join(" "), /delivered for/i, `${r.name}: names clients before approval`);
  }
});

test("every region has a map: even rows, and the office stands on the country", () => {
  for (const r of regionList) {
    const { rows, office } = regionTiles[r.code];
    assert.equal(new Set(rows.map((row) => row.length)).size, 1, `${r.name}: uneven rows`);
    const [col, row] = office;
    const around = [rows[row - 1]?.[col - 1], rows[row - 1]?.[col], rows[row]?.[col - 1], rows[row]?.[col]];
    assert.ok(
      around.some((cell) => cell && cell !== "."),
      `${r.name}: the office is off the map`,
    );
  }
});

test("the new country pages stay out of a normal build until they are released", () => {
  // Owner, 23 Dec 2026: the country pages come back after the full release.
  if (process.env.COUNTRY_PAGES_PREVIEW !== "true") assert.equal(COUNTRY_PAGES_NEW, COUNTRY_PAGES_SHOWN);
});
