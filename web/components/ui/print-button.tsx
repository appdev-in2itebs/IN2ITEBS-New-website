"use client";

import { Printer } from "lucide-react";

/** Opens the browser's print dialog, where "Save as PDF" gives a downloadable copy of the page. */
export function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong/50 bg-surface px-5 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action print:hidden"
    >
      <Printer aria-hidden size={17} />
      {label}
    </button>
  );
}
