import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

export const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

/**
 * Accessibility defects in the site itself, found by this suite on 1 December 2026 and left for a
 * site fix (tests do not change components). Each entry matches only that defect, so any other
 * violation, including a new contrast failure in a different colour pair, still fails the run.
 * The unfiltered check is kept as a `test.fixme` in theme-contrast.spec.ts; delete an entry here
 * once the site is fixed and that test passes.
 */
const KNOWN_DEFECTS: { rule: string; why: string; matches: (target: string, summary: string) => boolean }[] = [
  {
    rule: "color-contrast",
    why: "`text-gold` (#3F75A3) eyebrow labels on the subtle greys: 4.01:1 on #E3E9F1, 4.22:1 on #E8EFF5, 4.48:1 on #F2F5F9 (needs 4.5:1)",
    matches: (_, summary) => /foreground color: #3f75a3, background color: #(e3e9f1|e8eff5|f2f5f9)/.test(summary),
  },
  {
    rule: "color-contrast",
    why: "Muted Sand (#CDC8A5) step numerals on #E3E9F1, 1.38:1 (Converged service pages)",
    matches: (_, summary) => /foreground color: #cdc8a5, background color: #e3e9f1/.test(summary),
  },
  {
    rule: "color-contrast",
    why: "`.deliver-panel-num` numerals (#BEC6D3 on #FBFDFE), 1.68:1, not hidden from assistive technology",
    matches: (target, summary) =>
      target.includes("deliver-panel-num") && /foreground color: #bec6d3, background color: #fbfdfe/.test(summary),
  },
  {
    rule: "color-contrast",
    why: "`bg-brand-muted text-on-brand` chips on /about/where-we-stand/ (#F7F9FD on #A9CFEA), 1.55:1",
    matches: (_, summary) => /foreground color: #f7f9fd, background color: #a9cfea/.test(summary),
  },
  {
    rule: "nested-interactive",
    why: 'the lifecycle diagram on /services/advisory/ is role="img" with focusable descendants',
    matches: (target) => target.includes("min-w-\\[760px\\]"),
  },
];

type Violation = { id: string; nodes: { target: string; summary: string }[] };

/** Runs axe on the page and returns its violations as plain data, every node included. */
export async function axeViolations(page: Page): Promise<Violation[]> {
  const result = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  return result.violations.map((v) => ({
    id: v.id,
    nodes: v.nodes.map((n) => ({ target: n.target.join(" "), summary: n.failureSummary ?? "" })),
  }));
}

/** The violations that are not one of the known site defects listed above. */
export async function newAxeViolations(page: Page): Promise<Violation[]> {
  return (await axeViolations(page))
    .map((v) => ({
      ...v,
      nodes: v.nodes.filter((n) => !KNOWN_DEFECTS.some((d) => d.rule === v.id && d.matches(n.target, n.summary))),
    }))
    .filter((v) => v.nodes.length > 0);
}
