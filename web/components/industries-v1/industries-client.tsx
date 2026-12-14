"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Arrow, two } from "@/components/services-v1/parts";
import { PICK_EVENT, announcePick, type PickDetail } from "@/components/industries-v1/sector-field";
import type { SectorRow } from "@/content/industries-v1";

/**
 * "I work in [sector] → See our work". The accessible way to choose a sector; the live field
 * beside it follows the choice, and a click on a tile there sets this.
 */
export function SectorPicker({
  sectors,
  label,
  placeholder,
  button,
}: {
  sectors: { slug: string; name: string }[];
  label: string;
  placeholder: string;
  button: string;
}) {
  const id = useId();
  const router = useRouter();
  const select = useRef<HTMLSelectElement>(null);
  const [slug, setSlug] = useState("");

  useEffect(() => {
    const onPick = (e: Event) => {
      const detail = (e as CustomEvent<PickDetail>).detail;
      if (detail.from === "canvas") setSlug(detail.slug ?? "");
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, []);

  return (
    <form
      className="iv-picker"
      onSubmit={(e) => {
        e.preventDefault();
        if (slug) router.push(`/industries/${slug}/`);
        else select.current?.focus();
      }}
    >
      <label htmlFor={id} className="iv-picker__label">
        {label}
      </label>
      <span className="iv-picker__field">
        <select
          id={id}
          ref={select}
          value={slug}
          onChange={(e) => {
            setSlug(e.target.value);
            announcePick({ slug: e.target.value || null, from: "picker" });
          }}
        >
          <option value="">{placeholder}</option>
          {sectors.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        <svg aria-hidden viewBox="0 0 20 20" className="iv-picker__chev">
          <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <button type="submit" className="sv-btn sv-btn--primary iv-picker__go">
        {button}
      </button>
    </form>
  );
}

/**
 * The nine sectors as a scroll-through: on wide screens a pinned photograph on the left changes to
 * the sector whose row is passing the middle of the screen; on narrow screens each row carries its
 * own photograph.
 */
export function SectorScroll({ items }: { items: SectorRow[] }) {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.k));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((row) => row && io.observe(row));
    return () => io.disconnect();
  }, []);

  return (
    <div className="iv-scroll">
      <div className="iv-scroll__stage" aria-hidden>
        <div className="iv-scroll__frame">
          {items.map((item, n) => (
            <Image
              key={item.slug}
              src={item.photo}
              alt=""
              fill
              sizes="(min-width: 1024px) 42vw, 1px"
              className="iv-scroll__img"
              data-on={n === active ? "true" : undefined}
            />
          ))}
          <span className="iv-scroll__shade" />
          <span className="iv-scroll__count">
            <span className="iv-scroll__now">{two(active + 1)}</span> / {two(items.length)}
          </span>
        </div>
      </div>
      <ol className="iv-scroll__list">
        {items.map((item, n) => (
          <li
            key={item.slug}
            data-k={n}
            ref={(el) => {
              rows.current[n] = el;
            }}
            className="iv-sector"
            data-on={n === active ? "true" : undefined}
          >
            <Link href={`/industries/${item.slug}/`} className="iv-sector__link">
              <span className="iv-sector__photo" aria-hidden>
                <Image src={item.photo} alt="" fill sizes="(min-width: 1024px) 1px, 100vw" className="iv-sector__img" />
              </span>
              <span className="iv-sector__art" aria-hidden>
                <Image src={item.art} alt="" fill sizes="96px" className="iv-art-img" />
              </span>
              <span className="iv-sector__name">{item.name}</span>
              <span className="iv-sector__line">{item.line}</span>
              <span className="iv-sector__meta">
                {item.stories > 0 ? (
                  <>
                    <span className="iv-sector__count">
                      {item.stories} client {item.stories === 1 ? "story" : "stories"}
                    </span>
                    <span className="iv-sector__clients">{item.clients.join(" · ")}</span>
                  </>
                ) : (
                  <span className="iv-sector__count iv-sector__count--soon">Client stories coming soon</span>
                )}
              </span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
