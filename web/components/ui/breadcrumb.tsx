import Link from "next/link";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/**
 * The breadcrumb on every inner page: "Home › Services › Advisory › AI governance".
 *
 * Agreed with the owner (28 Nov 2026, the "way back home" review): sentence case at 14px so it reads
 * as links rather than a category label; the steps are links in Accent Blue (the steel-blue `gold`
 * token, #3F75A3), the current page is plain grey text and never a link. Every step must be a real
 * page: a crumb without an href is shown as text.
 *
 * On phones the trail is one short pattern, "Home › Advisory" (home and the section above this
 * page), with tap areas at least 44px tall.
 */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const current = trail[trail.length - 1];
  const steps = trail.slice(0, -1);
  const phoneSteps = steps.length > 2 ? [steps[0], steps[steps.length - 1]] : steps;
  const sep = (
    <span aria-hidden className="select-none text-foreground-muted/60">
      ›
    </span>
  );
  const step = (c: Crumb, tall = false) =>
    c.href ? (
      <Link
        href={c.href}
        className={cn(
          "font-medium text-gold underline-offset-4 transition-colors hover:text-action hover:underline focus-visible:underline",
          tall && "inline-flex min-h-11 items-center",
        )}
      >
        {c.label}
      </Link>
    ) : (
      <span className="text-foreground-muted">{c.label}</span>
    );

  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("hidden text-[0.875rem] leading-snug md:block", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {steps.map((c, i) => (
            <li key={`${c.label}-${i}`} className="inline-flex items-center gap-2">
              {step(c)}
              {sep}
            </li>
          ))}
          <li aria-current="page" className="text-foreground-muted">
            {current.label}
          </li>
        </ol>
      </nav>
      <nav aria-label="Breadcrumb" className={cn("text-[0.9375rem] leading-snug md:hidden", className)}>
        <ol className="-my-3 flex flex-wrap items-center gap-x-2">
          {phoneSteps.map((c, i) => (
            <li key={`${c.label}-${i}`} className="inline-flex items-center gap-2">
              {i > 0 ? sep : null}
              {step(c, true)}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
