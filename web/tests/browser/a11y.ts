import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

export const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

/**
 * Accessibility defects in the site itself that a test may tolerate while a fix is pending. Each
 * entry must match only that defect, so any other violation still fails the run. Empty since
 * 2 December 2026, when the five defects found on 1 December were fixed in the site.
 */
const KNOWN_DEFECTS: { rule: string; why: string; matches: (target: string, summary: string) => boolean }[] = [];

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
