"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, House, Menu, X } from "lucide-react";
import { COUNTRY_PAGES_SHOWN, mobileNav, primaryNav, primaryCta, servicesMenuPractices } from "@/content/nav";
import type { NavItem } from "@/content/types";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { MobileRegionLinks, RegionMenu } from "./region-menu";

/** The desktop row: the primary items. Off the homepage a Home link leads the row (owner, 26 Dec
 *  2026); below the desktop breakpoint it is a house button beside the menu button. */
const desktopNav = primaryNav.filter((item) => item.href !== "/");
const homeItem = { label: "Home", href: "/" };

/**
 * Window event that opens the site menu from outside the header: the homepage hero's hamburger
 * dispatches it before the first scroll, while the bar itself is still out of the way. On a phone
 * or tablet it opens the drawer; from the desktop breakpoint up (2026-09-21) it slides the header
 * bar itself in, so the visitor gets the flat navigation with its dropdowns rather than the
 * drawer. The detail carries the element focus returns to when the menu closes.
 */
export const OPEN_MENU = "in2it:open-menu";

/** The header's own desktop breakpoint: the flat nav shows and the drawer button hides at `xl`. */
const DESKTOP = "(min-width: 1280px)";

/**
 * How each dropdown lays out, after the existing in2itebs.com header (2026-09-19): Services is the
 * four-column mega-menu with group headings, Industries and Partners are full-width grids of
 * links, and About and Career are narrow lists under their own trigger.
 */
type MenuKind = "mega" | "grid-3" | "grid-4" | "list";
const menuKind: Record<string, MenuKind> = {
  Services: "mega",
  Industries: "grid-3",
  Partners: "grid-4",
};

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [expanded, setExpanded] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  /** Where focus goes back to when the drawer was opened from the hero, and whether it was. */
  const returnFocus = useRef<HTMLElement | null>(null);
  const [heroMenu, setHeroMenu] = useState(false);
  /** The bar has been called in over the hero by its hamburger, and stays until dismissed. */
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const open = (event: Event) => {
      returnFocus.current = (event as CustomEvent<{ returnTo?: HTMLElement }>).detail?.returnTo ?? null;
      if (window.matchMedia(DESKTOP).matches) {
        // Desktop: bring the bar in and hand focus to it. The logo, not a nav trigger, so no
        // dropdown springs open on its own.
        setPinned(true);
        requestAnimationFrame(() =>
          header.current?.querySelector<HTMLElement>('a[aria-label="In2IT EBS home"]')?.focus({ preventScroll: true }),
        );
        return;
      }
      setHeroMenu(true);
      setMobileOpen(true);
    };
    window.addEventListener(OPEN_MENU, open);
    return () => window.removeEventListener(OPEN_MENU, open);
  }, []);
  /** Dismiss the called-in bar: hide it again and put focus back on the hero's hamburger. */
  const unpin = () => {
    setPinned(false);
    setExpanded(null);
    const back = returnFocus.current;
    returnFocus.current = null;
    if (back?.isConnected && back.getClientRects().length) back.focus({ preventScroll: true });
  };
  useEffect(() => {
    if (!pinned) return;
    // Shrinking below the desktop breakpoint hands the menu back to the drawer button.
    const mq = window.matchMedia(DESKTOP);
    const resize = () => {
      if (!mq.matches) setPinned(false);
    };
    mq.addEventListener("change", resize);
    return () => mq.removeEventListener("change", resize);
  }, [pinned]);
  const triggers = useRef<Record<string, HTMLAnchorElement | null>>({});
  // Hover-open menus: the trigger wrapper is stretched to the pill's height and each panel hangs
  // from it with a transparent bridge, so the path into the panel never leaves the hover area; a
  // diagonal path that does leave it gets a short grace timer. The first panel opens after a short
  // intent delay so a pointer crossing the bar does not flash menus; once one is open, the next
  // word swaps it at once and without the drop-in (data-swap), the way a menu bar behaves.
  const closeTimer = useRef<number | null>(null);
  const openTimer = useRef<number | null>(null);
  const current = useRef<string | null>(null);
  const [swap, setSwap] = useState(false);
  useEffect(() => {
    current.current = expanded;
  }, [expanded]);
  const show = (href: string | null) => {
    setSwap(current.current !== null && href !== null && current.current !== href);
    current.current = href;
    setExpanded(href);
  };
  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const cancelOpen = () => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    cancelOpen();
    closeTimer.current = window.setTimeout(() => show(null), 160);
  };
  const scheduleOpen = (href: string) => {
    cancelClose();
    cancelOpen();
    if (current.current !== null) {
      show(href);
      return;
    }
    openTimer.current = window.setTimeout(() => show(href), 120);
  };
  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      if (openTimer.current !== null) window.clearTimeout(openTimer.current);
    },
    [],
  );
  const close = () => {
    setExpanded(null);
    drawer.current?.close();
    setMobileOpen(false);
  };
  useEffect(() => {
    setExpanded(null);
    drawer.current?.close();
    setMobileOpen(false);
    setHeroMenu(false);
    setPinned(false);
  }, [pathname]);
  useEffect(() => {
    // A press anywhere outside the header closes an open dropdown and lets a called-in bar go.
    const outside = (event: PointerEvent) => {
      if (header.current?.contains(event.target as Node)) return;
      setExpanded(null);
      setPinned(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  useEffect(() => {
    if (!mobileOpen) return;
    drawer.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const mq = window.matchMedia("(min-width: 1280px)");
    const resize = () => {
      if (mq.matches) {
        drawer.current?.close();
        setMobileOpen(false);
      }
    };
    mq.addEventListener("change", resize);
    return () => {
      document.body.style.overflow = previousOverflow;
      mq.removeEventListener("change", resize);
    };
  }, [mobileOpen]);
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const update = () => {
      // On the v1 homepage the bar waits until the services sheet has nearly covered the hero, so
      // the white bar never sits over the navy hero mid-transition.
      const edge = document.querySelector("[data-hero-track]") ? window.innerHeight * 0.85 : 20;
      el.dataset.scrolled = String(window.scrollY > 20);
      // On the homepage the header stays out of the hero's way until the first scroll, then slides
      // in. `data-at-top` drives that; the CSS keeps it visible whenever something inside has focus,
      // so the keyboard can always reach the navigation.
      el.dataset.atTop = String(window.scrollY <= edge);
      // Once the visitor scrolls, the bar is in on its own terms; the call-in is over, so coming
      // back to the top hides it again as usual.
      if (window.scrollY > edge) setPinned(false);
      // The observer below can lag a jump by a second or more while the page is busy; a direct
      // check on scroll switches the theme as soon as a section edge passes under the bar.
      probe();
    };
    const themedNow = () => document.querySelectorAll<HTMLElement>("main [data-theme], footer[data-theme]");
    const probe = () => {
      let top: HTMLElement | null = null;
      let at = -Infinity;
      for (const t of themedNow()) {
        const r = t.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40 && r.top > at) {
          at = r.top;
          top = t;
        }
      }
      // The pill contrasts with what is under it (owner, 26 Dec 2026): navy over light sections,
      // frosted white over dark ones. data-theme="dark" on the header means "the pill is dark".
      if (top?.dataset.theme === "dark") delete el.dataset.theme;
      else el.dataset.theme = "dark";
    };
    update();
    // The first application must not animate, or the bar paints and then slides away in front of
    // the visitor. `data-ready` turns the transition on one frame later, so only real scroll
    // changes animate. It is also why the hide keys off `data-at-top="true"` rather than the
    // attribute being absent: without JavaScript the attribute never appears and the bar stays put.
    // Two frames, not one: a single rAF still runs before the browser has painted the hidden
    // state, so the transition catches the change and the bar fades away in front of the visitor.
    // The second frame guarantees the hidden state is on screen before transitions are armed.
    let ready = 0;
    const arm = requestAnimationFrame(() => {
      ready = requestAnimationFrame(() => {
        el.dataset.ready = "true";
      });
    });
    window.addEventListener("scroll", update, { passive: true });
    // Over a dark section (data-theme="dark": the v1 homepage's navy bands) the bar turns
    // dark-transparent with the white logo; over everything else it is the white bar. The observer
    // watches a thin band where the bar sits.
    // A section may change its own theme as it scrolls (the homepage's halftone turns the services
    // section white); it says so with a "v1-theme" event.
    const under = new Set<HTMLElement>();
    // where themed sections overlap (the homepage's services section lies over the pinned hero),
    // the one that starts lowest is the one on top
    const paint = () => {
      let top: HTMLElement | null = null;
      let at = -Infinity;
      for (const t of under) {
        const y = t.getBoundingClientRect().top;
        if (y > at) {
          at = y;
          top = t;
        }
      }
      // The pill contrasts with what is under it (owner, 26 Dec 2026): navy over light sections,
      // frosted white over dark ones. data-theme="dark" on the header means "the pill is dark".
      if (top?.dataset.theme === "dark") delete el.dataset.theme;
      else el.dataset.theme = "dark";
    };
    const themed = document.querySelectorAll<HTMLElement>("main [data-theme], footer[data-theme]");
    const io = themed.length
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) under.add(e.target as HTMLElement);
              else under.delete(e.target as HTMLElement);
            }
            paint();
          },
          { rootMargin: "-40px 0px -95% 0px" },
        )
      : null;
    themed.forEach((t) => io?.observe(t));
    window.addEventListener("v1-theme", paint);
    return () => {
      io?.disconnect();
      window.removeEventListener("v1-theme", paint);
      cancelAnimationFrame(arm);
      cancelAnimationFrame(ready);
      window.removeEventListener("scroll", update);
    };
    // Re-run per page: the themed sections are looked up once, so a new page needs a new lookup.
  }, [pathname]);
  return (
    <header
      ref={header}
      data-over-hero={pathname === "/" ? "true" : undefined}
      // first paint, before the script measures: the homepage opens on its navy hero (white pill);
      // other pages assume a light top (navy pill) until the check below runs
      data-theme={pathname === "/" ? undefined : "dark"}
      data-hero-menu={heroMenu && mobileOpen ? "true" : undefined}
      data-pinned={pinned ? "true" : undefined}
      data-swap={swap ? "true" : undefined}
      className="site-header pointer-events-none fixed inset-x-0 top-0 z-40 text-foreground"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (expanded) {
          event.preventDefault();
          triggers.current[expanded]?.focus();
          setExpanded(null);
        } else if (pinned) {
          event.preventDefault();
          unpin();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setExpanded(null);
      }}
    >
      {/* The row keeps the old bar's height (80 / 96px), so no page below moves. The bar itself is a
          floating pill inside it: its outer edge sits a few pixels outside the page's content
          lines, so the logo and the button land exactly on them. */}
      <div className="container flex h-20 items-center md:h-24">
        <div className="site-pill pointer-events-auto relative -mx-2 flex h-14 flex-1 items-center justify-between gap-2 rounded-full pl-3 pr-2 sm:gap-4 lg:-mx-3 lg:pl-5 xl:h-[3.75rem]">
          {/* Left: the logo */}
          <div className="flex shrink-0 items-center pl-1 lg:pl-0">
            {/* The logo is the only "home" affordance, so it carries the accessible name. */}
            <Link href="/" aria-label="In2IT EBS home" className="flex shrink-0 rounded-md">
              {/* Both marks share one box, so the swap over dark sections moves nothing. */}
              <span className="site-logo">
                <Logo priority asLink={false} variant="navy" className="site-logo__navy h-8 w-auto xl:h-9" />
                <Logo asLink={false} variant="white" className="site-logo__white h-8 w-auto xl:h-9" />
              </span>
            </Link>
          </div>

          {/* Centre: the flat navigation (desktop only) */}
          <nav aria-label="Primary" className="hidden h-full items-center gap-0.5 xl:flex">
            {isHome ? null : (
              <div className="flex h-full items-center" onMouseEnter={() => scheduleClose()}>
                <Link
                  href="/"
                  onFocus={() => show(null)}
                  className="pill-link pill-home inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[0.9375rem] font-medium"
                >
                  <House aria-hidden size={15} strokeWidth={2} />
                  Home
                </Link>
              </div>
            )}
            {desktopNav.map((item, index) => {
              const id = `desktop-nav-${index}`;
              const kind: MenuKind = menuKind[item.label] ?? "list";
              const active =
                item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href);
              return (
                <div
                  key={item.label}
                  className={cn("flex h-full items-center", kind === "list" && "relative")}
                  onMouseEnter={() => (item.children ? scheduleOpen(item.href) : scheduleClose())}
                  onMouseLeave={() => item.children && scheduleClose()}
                >
                  <Link
                    ref={(el) => {
                      if (item.children) triggers.current[item.href] = el;
                    }}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup={item.children ? "true" : undefined}
                    aria-expanded={item.children ? expanded === item.href : undefined}
                    aria-controls={item.children ? id : undefined}
                    data-open={expanded === item.href ? "true" : undefined}
                    onFocus={() => show(item.children ? item.href : null)}
                    onKeyDown={(event) => {
                      if (!item.children || event.key !== "ArrowDown") return;
                      event.preventDefault();
                      show(item.href);
                      requestAnimationFrame(() => document.querySelector<HTMLElement>(`#${id} a[href]`)?.focus());
                    }}
                    className="pill-link inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[0.9375rem] font-medium"
                  >
                    {item.label}
                    {item.children ? (
                      <ChevronDown
                        aria-hidden
                        size={14}
                        strokeWidth={2.25}
                        className={cn("pill-chevron opacity-80", expanded === item.href && "rotate-180")}
                      />
                    ) : null}
                  </Link>
                  {item.children && (
                    <div
                      id={id}
                      hidden={expanded !== item.href}
                      className={cn("nav-drop absolute top-full pt-2.5", kind === "list" ? "left-0 w-72" : "inset-x-0")}
                    >
                      <div
                        className={cn(
                          "nav-panel max-h-[calc(100dvh-7rem)] overflow-y-auto",
                          kind === "list" ? "rounded-[1.25rem] p-2" : "rounded-[1.75rem] px-8 py-7",
                        )}
                      >
                        {kind === "mega" ? (
                          <MegaMenu onNavigate={close} />
                        ) : kind === "list" ? (
                          <LinkList items={item.children} onNavigate={close} />
                        ) : (
                          <LinkGrid items={item.children} columns={kind === "grid-4" ? 4 : 3} onNavigate={close} />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: the region menu (desktop), the one call to action, and the menu button below the
              desktop breakpoint, where a thumb expects it */}
          <div className="flex h-full items-center gap-1.5">
            {COUNTRY_PAGES_SHOWN ? <RegionMenu /> : null}
            <Link
              href={primaryCta.href}
              className="pill-cta hidden h-10 shrink-0 items-center rounded-full px-5 text-[0.9375rem] font-semibold sm:inline-flex xl:h-11"
            >
              {primaryCta.label}
            </Link>
            {isHome ? null : (
              <Link
                href="/"
                aria-label="Home"
                className="pill-icon inline-flex h-10 w-10 items-center justify-center rounded-full xl:hidden"
              >
                <House size={19} aria-hidden />
              </Link>
            )}
            <button
              ref={opener}
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(true)}
              className="pill-icon inline-flex h-10 w-10 items-center justify-center rounded-full xl:hidden"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      <dialog
        ref={drawer}
        id="mobile-navigation"
        aria-labelledby="mobile-menu-title"
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'a[href],button:not([disabled]),select:not([disabled]),input:not([disabled]),summary,[tabindex="0"]',
            ),
          ).filter((el) => el.getClientRects().length > 0);
          const first = items[0],
            last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClose={() => {
          setMobileOpen(false);
          setHeroMenu(false);
          const back = returnFocus.current;
          returnFocus.current = null;
          if (back?.isConnected && back.getClientRects().length) back.focus();
          else if (opener.current?.getClientRects().length) opener.current.focus();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-dvh w-screen max-w-none overflow-y-auto bg-canvas p-5 text-foreground backdrop:bg-brand/60"
      >
        <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-4">
          <h2 id="mobile-menu-title" className="heading-plain text-xl font-medium">
            Explore In2IT EBS
          </h2>
          <button
            autoFocus
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="pill-icon inline-flex h-11 w-11 items-center justify-center rounded-full"
          >
            <X size={22} aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile">
          <MobileLinks items={isHome ? mobileNav : [homeItem, ...mobileNav]} onNavigate={close} />
        </nav>
        {COUNTRY_PAGES_SHOWN ? <MobileRegionLinks onNavigate={close} /> : null}
        <div className="mt-6 flex flex-col gap-4 border-t border-border-subtle pt-5">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-foreground-muted">Direct Email</span>
            <a
              href="mailto:info@in2itebs.com"
              className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
            >
              info@in2itebs.com
            </a>
          </div>
          <Link
            href={primaryCta.href}
            onClick={close}
            className="pill-cta inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-base font-semibold"
          >
            {primaryCta.label}
          </Link>
        </div>
      </dialog>
    </header>
  );
}

/** One row in a dropdown: a neutral chip that fills on hover, no hairlines inside the floating panel. */
function MenuLink({ item, onNavigate, className }: { item: NavItem; onNavigate: () => void; className?: string }) {
  return (
    <Link
      onClick={onNavigate}
      href={item.href}
      className={cn(
        "panel-link group flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 text-[0.95rem]",
        className,
      )}
    >
      {item.label}
      <ArrowRight aria-hidden size={14} className="panel-arrow shrink-0" />
    </Link>
  );
}

/** The narrow About / Careers panel: one column of links. */
function LinkList({ items, onNavigate }: { items: NavItem[]; onNavigate: () => void }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.label}>
          <MenuLink item={item} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

/** The Industries (three-up) panel: a grid of links across the pill's width. */
function LinkGrid({ items, columns, onNavigate }: { items: NavItem[]; columns: 3 | 4; onNavigate: () => void }) {
  return (
    <ul className={cn("grid gap-x-4 gap-y-0.5", columns === 4 ? "grid-cols-4" : "grid-cols-3")}>
      {items.map((item) => (
        <li key={item.label}>
          <MenuLink item={item} onNavigate={onNavigate} className="text-base" />
        </li>
      ))}
    </ul>
  );
}

/**
 * The Services dropdown (content/nav.ts, redesigned 13 Dec 2026): three pillar columns, each its
 * name and its pages, and the fixed-scope offers in one tinted card on the right. Names in the
 * display serif, links in the sans, nothing else: no heading row, no taglines, no dividers, no
 * repeated "Explore" links. Space does the separating.
 */
function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const menu = servicesMenuPractices;
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_minmax(0,0.95fr)] gap-x-10">
      {menu.practices.map((practice) => (
        <div key={practice.name} className="flex flex-col">
          <Link
            onClick={onNavigate}
            href={practice.href}
            className="panel-title group inline-flex items-center gap-2 self-start font-display text-[1.375rem] font-medium leading-tight text-foreground"
          >
            {practice.name}
            <ArrowRight aria-hidden size={16} className="panel-arrow shrink-0" />
          </Link>
          <ul className="-mx-3 mt-3">
            {practice.links.map((link) => (
              <li key={link.href}>
                <Link
                  onClick={onNavigate}
                  href={link.href}
                  className="panel-link flex min-h-10 items-center rounded-lg px-3 py-2 text-[0.9375rem]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="panel-well flex flex-col rounded-2xl p-5">
        <p className="font-display text-lg font-medium leading-tight text-foreground">{menu.offers.heading}</p>
        <p className="mt-1 text-[0.8125rem] leading-snug text-foreground-muted">{menu.offers.body}</p>
        <ul className="-mx-2 mt-3">
          {menu.offers.links.map((link) => (
            <li key={link.href}>
              <Link
                onClick={onNavigate}
                href={link.href}
                className="panel-link flex min-h-9 items-center rounded-lg px-2 py-1.5 text-[0.875rem]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          onClick={onNavigate}
          href={menu.offers.more.href}
          className="panel-more mt-auto inline-flex items-center gap-1.5 self-start pt-3 text-[0.8125rem] font-semibold text-foreground"
        >
          {menu.offers.more.label} <ArrowRight aria-hidden size={13} />
        </Link>
      </div>
    </div>
  );
}

function MobileLinks({ items, onNavigate, level = 0 }: { items: NavItem[]; onNavigate: () => void; level?: number }) {
  return (
    <ul className={cn("space-y-1", level > 0 && "my-1.5 ml-3 space-y-1 border-l border-border-subtle/60 pl-3.5")}>
      {items.map((item) => (
        <li key={item.label}>
          {item.children ? (
            <details className="group py-1" open={level === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between py-2 text-base font-semibold text-foreground">
                {item.href ? (
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span>{item.label}</span>
                )}
                <ChevronDown
                  size={16}
                  className="ml-2 shrink-0 text-foreground-muted transition-transform [details[open]>summary>&]:rotate-180"
                />
              </summary>
              <div className="pb-1">
                <MobileLinks items={item.children} onNavigate={onNavigate} level={level + 1} />
              </div>
            </details>
          ) : (
            <Link
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "inline-flex min-h-11 items-center py-1 underline-offset-4 hover:underline",
                level === 0 ? "text-base font-semibold text-foreground" : "text-sm font-medium text-foreground-muted",
              )}
            >
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
