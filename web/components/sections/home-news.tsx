"use client";

import { useCallback, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroFigure } from "@/components/sections/hero-figure";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { insights as shippedInsights } from "@/content/insights";
import type { Insight } from "@/content/types";

/**
 * "08 DEC 2026" — the old site's badge, with the year restored.
 *
 * The year is not decoration. A card reading "25 FEB" is read as recent by everybody, which is
 * exactly wrong when the piece is two years old, and an insight strip that quietly overstates its
 * own freshness is the cheapest credibility loss on the site. Pinned to UTC so server and client
 * agree and the markup does not flicker on hydration.
 */
const badgeFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function badge(iso: string) {
  if (!iso) return null;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : badgeFormatter.format(date).toUpperCase();
}

/** How long a card takes to leave or step forward; matches `.news-deck-card` in globals.css. */
const SETTLE_MS = 700;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "News & articles" as a card deck (owner's pick, 1 December 2026, option B of the section review).
 *
 * The strip it replaces drifted right to left with its cards running off the edge, so the last
 * headline was always cut in half and nothing said there were more. Now one article sits in front
 * with the next two peeking out behind it. Next throws the front card aside and the one behind
 * steps up; Previous brings it back from the left. Buttons, a swipe and the arrow keys all work.
 *
 * Only the front card is reachable by keyboard and assistive technology; the others are inert
 * until they come forward. Pictures load for the front three and the one behind the left edge,
 * so a long archive does not fetch every image at once. Under reduced motion the cards swap
 * without travelling.
 */
export function HomeNews({ insights = shippedInsights }: { insights?: Insight[] }) {
  const count = insights.length;
  const [current, setCurrent] = useState(0);
  const [flying, setFlying] = useState<number | null>(null);
  const [entering, setEntering] = useState<number | null>(null);
  const busy = useRef(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const go = useCallback(
    (direction: 1 | -1) => {
      if (busy.current || count < 2) return;
      busy.current = true;
      setTimeout(() => (busy.current = false), 420);
      if (direction === 1) {
        // The front card flies off to the left while everything behind it steps forward.
        setFlying(current);
        setCurrent((current + 1) % count);
        setTimeout(() => setFlying(null), SETTLE_MS);
      } else {
        // The previous card is placed off to the left with no transition, then released so it
        // travels back in to the front.
        const back = (current - 1 + count) % count;
        setEntering(back);
        setCurrent(back);
        requestAnimationFrame(() => requestAnimationFrame(() => setEntering(null)));
      }
    },
    [count, current],
  );

  if (!count) return null;

  return (
    <section
      data-home-news
      aria-labelledby="home-news-title"
      className="seamless-section relative overflow-hidden border-t border-border-subtle bg-surface py-20 md:py-28"
    >
      <div aria-hidden className="absolute -right-32 top-16 h-96 w-96 rounded-full bg-action/[0.05] blur-[110px]" />

      <Container className="relative">
        {/* Centred like the rest of the closing run. */}
        <Stagger className="mb-10 text-center">
          <StaggerItem>
            <h2 id="home-news-title" className="mx-auto max-w-[16ch] text-band font-medium">
              <Words variant="bloom">News &amp; articles.</Words>
            </h2>
          </StaggerItem>
        </Stagger>

        <Reveal className="mx-auto max-w-5xl">
          <div
            data-news-track
            role="region"
            aria-roledescription="carousel"
            aria-label="News and articles"
            tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") go(1);
              if (event.key === "ArrowLeft") go(-1);
            }}
            onPointerDown={(event) => (startX.current = event.clientX)}
            onPointerUp={(event) => {
              if (startX.current === null) return;
              const dx = event.clientX - startX.current;
              startX.current = null;
              swiped.current = Math.abs(dx) > 50;
              if (swiped.current) go(dx < 0 ? 1 : -1);
            }}
            // A swipe that ends over the card must not also open the article.
            onClickCapture={(event) => {
              if (!swiped.current) return;
              swiped.current = false;
              event.preventDefault();
              event.stopPropagation();
            }}
            className="news-deck select-none"
          >
            {insights.map((article, index) => {
              const depth = (index - current + count) % count;
              const front = depth === 0;
              // Cards beyond the second one behind sit hidden at the back of the stack.
              const p = Math.min(depth, 3);
              const loadImage = depth <= 2 || depth === count - 1;
              const day = badge(article.date) ?? article.dateLabel?.toUpperCase();
              return (
                <article
                  key={article.slug}
                  data-p={p}
                  data-depth={depth >= 3 ? "far" : undefined}
                  data-fly={flying === index || entering === index ? "" : undefined}
                  data-instant={entering === index ? "" : undefined}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  aria-hidden={!front || undefined}
                  inert={!front}
                  style={{ "--p": p, zIndex: count - depth } as CSSProperties}
                  className="news-deck-card"
                >
                  <Link
                    href={article.href ?? `/insights/${article.slug}/`}
                    data-news-article={article.slug}
                    draggable={false}
                    className="group grid h-full overflow-hidden rounded-feature border border-border-subtle/70 bg-surface shadow-glass-hover md:min-h-[20rem] md:grid-cols-[1.05fr_1fr]"
                  >
                    <span className="relative block aspect-[16/9] overflow-hidden bg-surface-subtle md:aspect-auto">
                      {loadImage &&
                        (article.image ? (
                          <Image
                            src={article.image}
                            alt=""
                            fill
                            draggable={false}
                            sizes="(min-width: 768px) 30rem, 100vw"
                            loading={front ? "eager" : "lazy"}
                            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                          />
                        ) : (
                          <HeroFigure figureKey={`insights/${article.slug}`} className="absolute inset-0" />
                        ))}
                      {/* Every card carries its date, as the live listing does. */}
                      {day && (
                        <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-brand px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-on-brand">
                          {day}
                        </span>
                      )}
                    </span>

                    <span className="news-deck-body flex flex-col justify-center gap-3 p-6 md:p-10">
                      <span className="label-caps text-gold">{article.category}</span>
                      <span className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-[1.18] text-foreground transition-colors group-hover:text-action">
                        {article.title}
                      </span>
                      <span className="line-clamp-3 text-[0.95rem] leading-relaxed text-foreground-muted">
                        {article.excerpt}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-action">
                        Read article
                        <ArrowRight
                          aria-hidden
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous article"
              className="news-deck-button grid h-12 w-12 place-items-center rounded-full border border-border-subtle bg-surface text-foreground"
            >
              <ArrowLeft aria-hidden size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next article"
              className="news-deck-button grid h-12 w-12 place-items-center rounded-full border border-border-subtle bg-surface text-foreground"
            >
              <ArrowRight aria-hidden size={18} />
            </button>
            {/* A progress line rather than one dot per article: the archive runs to eighteen. */}
            <span
              aria-hidden
              className="relative h-[3px] max-w-[12rem] flex-1 overflow-hidden rounded-full bg-border-subtle"
            >
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-gold transition-[width] duration-700 ease-out motion-reduce:transition-none"
                style={{ width: `${((current + 1) / count) * 100}%` }}
              />
            </span>
            <span className="ml-auto font-display text-lg tabular-nums text-foreground-muted" aria-live="polite">
              <span className="text-foreground">{pad(current + 1)}</span> / {pad(count)}
            </span>
          </div>
        </Reveal>

        <div className="mt-8 flex justify-center">
          <Link
            href="/insights/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline"
          >
            All insights <ArrowUpRight aria-hidden size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
