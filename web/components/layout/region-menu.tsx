"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Globe } from "lucide-react";
import { regionList, regionOfPath, regionPath, getRegion } from "@/content/regions";
import { useRegion } from "./region-preference";
import { cn } from "@/lib/utils";

/**
 * Whether the header and the phone menu offer the country pages. Off until the redesigned country
 * pages are released (owner, 23 Dec 2026); set it to true to bring both lists back.
 */
export const REGION_MENU_SHOWN: boolean = false;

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
        data-open={open ? "true" : undefined}
        className="region-trigger pill-link inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[0.8125rem] font-medium uppercase tracking-[0.06em]"
      >
        <Globe aria-hidden size={16} strokeWidth={1.75} />
        {current ? getRegion(current).name : "Global"}
        <ChevronDown
          aria-hidden
          size={14}
          strokeWidth={2.25}
          className={cn("pill-chevron opacity-60", open && "rotate-180")}
        />
      </button>
      <div
        id="region-menu"
        hidden={!open}
        className="nav-panel absolute right-0 top-full mt-2.5 w-72 rounded-[1.25rem] p-2"
      >
        <ul>
          {regionList.map((r) => (
            <li key={r.code}>
              <Link
                href={regionPath(r.code)}
                aria-current={current === r.code ? "page" : undefined}
                onClick={() => r.formRegion && choose(r.formRegion)}
                className={cn(
                  "panel-link flex min-h-11 items-center justify-between rounded-xl px-3 text-[0.95rem] font-medium",
                )}
              >
                {r.name}
                <ArrowRight aria-hidden size={14} className="panel-arrow shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/about/markets/"
          className="panel-more panel-rule mx-1 mt-1 flex min-h-11 items-center border-t px-2 pt-1 text-sm font-semibold text-foreground"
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
                "flex min-h-11 items-center text-[0.95rem] font-semibold text-foreground underline-offset-4 hover:underline",
                current === r.code && "underline",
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
