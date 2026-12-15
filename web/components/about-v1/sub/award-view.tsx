"use client";

import { useRef } from "react";
import Image from "next/image";

/**
 * "See the award": the photograph of the award itself, opened only when a visitor asks for it.
 * The redesigned pages carry no real-world photographs (owner, 14 December 2026), so the awards
 * are listed as type and the photograph stays one deliberate click away, as evidence.
 *
 * A native <dialog>: focus moves in and returns to the button, Escape closes it, and a click on
 * the backdrop closes it too.
 */
export function AwardView({
  name,
  image,
  width,
  height,
  label,
}: {
  name: string;
  image: string;
  width: number;
  height: number;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="as-award__view" onClick={() => ref.current?.showModal()}>
        {label}
        <span className="sr-only">: {name}</span>
      </button>
      <dialog
        ref={ref}
        className="as-dialog"
        aria-label={name}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <figure className="as-dialog__figure">
          <Image src={image} alt={`The ${name} award`} width={width} height={height} sizes="min(80vw, 28rem)" />
          <figcaption>{name}</figcaption>
        </figure>
        <form method="dialog">
          <button type="submit" className="as-dialog__close" aria-label="Close">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </form>
      </dialog>
    </>
  );
}
