import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PLATFORMS, type PlatformGroup, type PlatformId } from "@/content/platforms";

/**
 * A headline split into words, each rising out of its own mask (CSS only, before hydration).
 * `accent` names a run of words set in the italic accent, the brand's one typographic flourish.
 */
/**
 * Hero headline size by length (owner, 19 Dec 2026): the copy v2 headlines are longer, so long ones
 * step down a size to keep the 3-line hero, with the words unchanged.
 */
export function h1Class(text: string) {
  const n = text.length;
  return n > 58 ? "sv-h1 sv-h1--xlong" : n > 40 ? "sv-h1 sv-h1--long" : "sv-h1";
}

export function Words({ text, accent, start = 0 }: { text: string; accent?: string; start?: number }) {
  const words = text.split(" ");
  const strip = (w: string) => w.replace(/[.,;:!?]+$/, "");
  const accentWords = accent ? accent.split(" ") : [];
  let from = -1;
  if (accentWords.length) {
    from = words.findIndex((_, k) => accentWords.every((a, j) => strip(words[k + j] ?? "") === a));
  }
  const isAccent = (k: number) => from >= 0 && k >= from && k < from + accentWords.length;
  return (
    <>
      {words.map((word, k) => {
        const core = strip(word);
        const tail = word.slice(core.length);
        return (
          <span key={k}>
            <span className="sv-word" aria-hidden>
              <span className="sv-word__in" style={{ "--i": start + k } as CSSProperties}>
                {isAccent(k) ? (
                  <>
                    <em className="sv-accent">{core}</em>
                    {tail}
                  </>
                ) : (
                  word
                )}
              </span>
            </span>
            {k < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </>
  );
}

export function Arrow() {
  return (
    <span className="sv-arrow" aria-hidden>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
    </span>
  );
}

export function DocIcon() {
  return (
    <svg className="sv-doc__icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M9 4h13l7 7v21H9z" strokeLinejoin="round" />
      <path d="M22 4v7h7M13 18h12M13 23h12M13 28h7" strokeLinecap="round" />
    </svg>
  );
}

type Crumb = { label: string; href?: string };

export function SvHero({
  crumbs,
  h1,
  accent,
  sub,
  photo,
  object,
  live,
  actions,
  className,
}: {
  crumbs: Crumb[];
  h1: string;
  accent?: string;
  sub: string;
  /** Retired (owner, 14 Dec 2026: no real-world photos); kept only for pages not yet moved. */
  photo?: string;
  /** A cut-out object floated on the navy in place of the photograph. */
  object?: { src: string; width: number; height: number };
  /** A live visual (a client component) floated on the navy in place of the photograph. */
  live?: ReactNode;
  actions: ReactNode;
  /** An extra class on the section, for a page that needs to tune the hero (e.g. a longer h1). */
  className?: string;
}) {
  const words = h1.split(" ").length;
  return (
    <section
      aria-labelledby="sv-hero-title"
      className={[
        live
          ? "sv sv--navy sv-hero sv-hero--object sv-hero--live"
          : object
            ? "sv sv--navy sv-hero sv-hero--object"
            : "sv sv--navy sv-hero",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-theme="dark"
    >
      <span aria-hidden className="sv-hero__glow" />
      <span aria-hidden className="sv-hero__dots" />
      <Container className="sv-hero__grid">
        <div className="sv-hero__text">
          <nav aria-label="Breadcrumb" className="sv-enter" style={{ "--d": "150ms" } as CSSProperties}>
            <ol className="sv-crumbs">
              {crumbs.map((crumb) => (
                <li key={crumb.label}>
                  {crumb.href ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 id="sv-hero-title" className={h1Class(h1)} aria-label={h1}>
            <Words text={h1} accent={accent} />
          </h1>
          <p className="sv-hero__sub sv-enter" style={{ "--d": `${400 + words * 55}ms` } as CSSProperties}>
            {sub}
          </p>
          <div className="sv-hero__actions sv-enter" style={{ "--d": `${520 + words * 55}ms` } as CSSProperties}>
            {actions}
          </div>
        </div>
        {live ? (
          <figure className="sv-hero__object sv-hero__object--live" aria-hidden>
            <span className="sv-hero__object-glow" />
            {live}
          </figure>
        ) : object ? (
          <figure className="sv-hero__object" aria-hidden>
            <span className="sv-hero__object-glow" />
            <Image
              src={object.src}
              alt=""
              width={object.width}
              height={object.height}
              priority
              sizes="(min-width: 1024px) 36vw, 80vw"
              className="sv-hero__object-img"
            />
          </figure>
        ) : photo ? (
          <figure className="sv-hero__photo" aria-hidden>
            <Image src={photo} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="sv-hero__img" />
          </figure>
        ) : null}
      </Container>
    </section>
  );
}

export function SvClosing({
  heading,
  accent,
  body,
  secondary = { label: "See our work", href: "/our-work/" },
  primary = { label: "Plan your next change", href: "/contact/" },
}: {
  heading: string;
  accent?: string;
  body: string;
  /** The first button; the contact door unless a page (Careers) needs its own. */
  primary?: { label: string; href: string };
  /** The second button; null leaves it out (on Our work itself). */
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section aria-labelledby="sv-closing-title" className="sv sv--navy sv-closing" data-theme="dark">
      <span aria-hidden className="sv-closing__dots" />
      <Container>
        <h2 id="sv-closing-title" className="sv-closing__line" aria-label={heading} data-sv-watch>
          <Words text={heading} accent={accent} />
        </h2>
        <p className="sv-closing__body">{body}</p>
        <div className="sv-closing__actions">
          <Link href={primary.href} className="sv-btn sv-btn--primary">
            {primary.label}
          </Link>
          {secondary ? (
            <Link href={secondary.href} className="sv-btn sv-btn--secondary">
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

export const two = (n: number) => String(n).padStart(2, "0");

/**
 * One platform: the vendor's logo in grey, or its name set as a plain wordmark where the vendor
 * gives partners no file (content/platforms.ts says which and why).
 */
function PlatformMark({ id }: { id: PlatformId }) {
  const { name, logo } = PLATFORMS[id];
  if (!logo) {
    const [vendor, ...product] = name.split(" ");
    return (
      <span className="sv-mark sv-mark--name">
        <b>{vendor}</b> {product.join(" ")}
      </span>
    );
  }
  return (
    <span className="sv-mark" style={{ "--h": `${logo.height}px` } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt={name}
        width={Math.round(logo.height * logo.ratio)}
        height={logo.height}
        loading="lazy"
        decoding="async"
      />
      {logo.suffix ? (
        <span className="sv-mark__suffix" aria-hidden>
          {logo.suffix}
        </span>
      ) : null}
    </span>
  );
}

function PlatformMarks({ items }: { items: PlatformId[] }) {
  return (
    <ul className="sv-marks">
      {items.map((id) => (
        <li key={id}>
          <PlatformMark id={id} />
        </li>
      ))}
    </ul>
  );
}

/**
 * The vendor platforms a service works on, as one row of greyed marks (owner, 26 Dec 2026, in place
 * of the text tags). Products are what we work on and services are what clients buy (owner, 17 Dec
 * 2026), so platforms never appear as services or menu items.
 */
export function SvPlatforms({ label, items }: { label: string; items: PlatformId[] }) {
  return (
    <div className="sv-platforms" data-sv-reveal>
      <p className="sv-platforms__label">{label}</p>
      <PlatformMarks items={items} />
    </div>
  );
}

/** Every platform of a pillar, grouped by the job it does. */
export function SvPlatformGroups({ heading, groups }: { heading: string; groups: PlatformGroup[] }) {
  return (
    <div className="sv-stack" data-sv-reveal>
      <h3 className="sv-h3">{heading}</h3>
      <dl className="sv-stack__groups">
        {groups.map((group) => (
          <div key={group.name} className="sv-stack__group">
            <dt>{group.name}</dt>
            <dd>
              <PlatformMarks items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * The ERP business areas as tiles (18 Dec 2026): name, the processes in scope and the client whose
 * story the area page tells. One component on the pillar (navy), ERP transformation and each area
 * page. `current` marks the page you are on; it is left out of the grid by the caller.
 */
export function SvAreas({
  items,
  label = "Client story",
}: {
  items: { name: string; scope: string; client: string; href: string }[];
  label?: string;
}) {
  return (
    <ul className="sv-areas" data-count={items.length}>
      {items.map((item, n) => (
        <li key={item.href} data-sv-reveal style={{ "--i": n % 4 } as CSSProperties}>
          <Link href={item.href} className="sv-area">
            <span className="sv-area__name">{item.name}</span>
            <span className="sv-area__scope">{item.scope}</span>
            <span className="sv-area__client">
              <span className="sv-area__label">{label}</span>
              {item.client}
            </span>
            <Arrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}
