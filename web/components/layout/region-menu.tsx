"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Globe } from "lucide-react";
import { regionList, regionOfPath, regionPath, getRegion } from "@/content/regions";
import { useRegion } from "./region-preference";
import { cn } from "@/lib/utils";

/**
 * The region menu in the header (MD, 2 December 2026, after Wipro's): a globe with the region the
 * visitor is in ("Global" on every page that is not a region page), opening a list of our regions.
 * Choosing one opens its page (content/regions.ts) and sets the enquiry form's region.
 */
export function RegionMenu() {
  const pathname = usePathname();
  const current = regionOfPath(pathname);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { choose } = useRegion();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  return (
    <div
      ref={box}
      className="relative hidden self-stretch xl:flex xl:items-center"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          box.current?.querySelector<HTMLButtonElement>("button")?.focus();
        }
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="region-menu"
        aria-label={`Region: ${current ? getRegion(current).name : "Global"}. Choose a region`}
        onClick={() => setOpen((v) => !v)}
        className="region-trigger inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:text-action"
      >
        <Globe aria-hidden size={18} />
        {current ? getRegion(current).name : "Global"}
        <ChevronDown aria-hidden size={15} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <div
        id="region-menu"
        hidden={!open}
        className="glass-elevated absolute right-0 top-full w-72 rounded-b-feature border-t-0 p-3 [--glass-alpha-elevated:0.96]"
      >
        <ul>
          {regionList.map((r) => (
            <li key={r.code}>
              <Link
                href={regionPath(r.code)}
                aria-current={current === r.code ? "page" : undefined}
                onClick={() => r.formRegion && choose(r.formRegion)}
                className={cn(
                  "flex min-h-11 items-center justify-between rounded-control px-4 text-[0.95rem] font-semibold text-foreground hover:bg-surface-subtle hover:text-action",
                  current === r.code && "text-action",
                )}
              >
                {r.name}
                <ChevronRight aria-hidden size={16} />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/about/markets/"
          className="mt-2 flex min-h-11 items-center border-t border-border-subtle px-4 pt-2 text-sm font-semibold text-action hover:underline"
        >
          All locations
        </Link>
      </div>
    </div>
  );
}

/** The same list in the phone menu. */
export function MobileRegionLinks({ onNavigate }: { onNavigate: () => void }) {
  const current = regionOfPath(usePathname());
  const { choose } = useRegion();
  return (
    <div className="mt-6 border-t border-border-subtle pt-5">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
        <Globe aria-hidden size={16} /> Regions
      </p>
      <ul className="mt-2 grid grid-cols-2 gap-x-4">
        {regionList.map((r) => (
          <li key={r.code}>
            <Link
              href={regionPath(r.code)}
              aria-current={current === r.code ? "page" : undefined}
              onClick={() => {
                if (r.formRegion) choose(r.formRegion);
                onNavigate();
              }}
              className={cn(
                "flex min-h-11 items-center text-[0.95rem] font-semibold text-foreground hover:text-action",
                current === r.code && "text-action",
              )}
            >
              {r.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
