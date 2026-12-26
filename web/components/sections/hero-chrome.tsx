"use client";
import { Menu } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { OPEN_MENU } from "@/components/layout/header";

/**
 * The chrome that sits on the hero footage before the first scroll (owner, 2026-09-21): the white
 * logo top-left and a round hamburger top-right, both inside the hero so they scroll away with
 * the footage while the real header slides in over them. The hamburger opens the site drawer on
 * a phone or tablet; on desktop it slides the header bar itself in, with the flat navigation and
 * its dropdowns (see OPEN_MENU in components/layout/header.tsx). The scroll cue is the site-wide
 * floating button in components/layout/scroll-down.tsx, not part of the hero.
 */
export function HeroChrome({
  logo = "white",
  flat = false,
}: {
  logo?: "white" | "light-blue";
  /** On flat navy (the v1 hero): the logo sits on the content edge, with no drop shadow. */
  flat?: boolean;
}) {
  const onEdge = flat || logo === "light-blue";
  return (
    // The v1 hero lines the logo up with the page's content edge (the container); the footage hero
    // keeps it near the screen edge.
    <div
      className={
        !onEdge
          ? "hero-chrome absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7"
          : "hero-chrome container absolute inset-x-0 top-0 z-20 flex items-center justify-between pt-5 sm:pt-7"
      }
    >
      {/* On flat navy (the v1 hero) the brand's light-blue logo needs no shadow; over footage the
          white logo keeps its shadow for contrast. */}
      <Logo
        variant={logo}
        priority
        className={!onEdge ? "h-9 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:h-11" : "h-9 w-auto sm:h-11"}
      />
      <button
        type="button"
        aria-label="Open site menu"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        onClick={(event) =>
          window.dispatchEvent(new CustomEvent(OPEN_MENU, { detail: { returnTo: event.currentTarget } }))
        }
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-on-brand/25 bg-on-brand/15 text-on-brand shadow-md backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-on-brand/25"
      >
        <Menu size={22} aria-hidden />
      </button>
    </div>
  );
}
