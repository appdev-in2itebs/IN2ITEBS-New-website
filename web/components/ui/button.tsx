import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "on-dark";

// Hover, lift and press: app/buttons.css.
const base =
  "ui-btn inline-flex min-h-12 items-center justify-center gap-4 rounded-full px-6 py-3 text-sm font-semibold tracking-[-0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  primary: "ui-btn--primary bg-action text-on-action shadow-glass focus-visible:ring-offset-surface",
  secondary: "ui-btn--secondary glass text-foreground focus-visible:ring-offset-surface",
  ghost: "ui-btn--ghost text-foreground focus-visible:ring-offset-surface",
  "on-dark":
    "ui-btn--on-dark bg-on-brand text-brand shadow-glass focus-visible:ring-brand-muted focus-visible:ring-offset-brand",
};

export function Button({
  children,
  href,
  variant = "primary",
  withArrow = false,
  className,
  external,
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span>{children}</span>
      {withArrow ? <ArrowUpRight size={16} strokeWidth={1.6} className="ui-btn__arrow" /> : null}
    </>
  );
  const cls = cn(base, variants[variant], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
