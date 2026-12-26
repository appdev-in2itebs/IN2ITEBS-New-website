import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import heroImages from "@/content/hero-images";
import { clients } from "@/content/clients";
import { site } from "@/content/site";
import type { Testimonial } from "@/content/types";
import { Arrow, SvClosing, Words, h1Class } from "@/components/services-v1/parts";
import { Container } from "@/components/ui/container";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { testimonials as shippedTestimonials } from "@/content/testimonials";
import { clientTestimonialsApproved } from "@/content/compliance";
import { DemoForm } from "@/components/forms/demo-form";
import { BLOCKS, HOME_SECTIONS, safeHref, youtubeId, type Block, type HomeSection } from "@/lib/builder/blocks";
import { cn } from "@/lib/utils";
import { Markdown } from "./markdown";
import "@/components/services-v1/services-v1.css";
import "./blocks-v1.css";

/**
 * Draws page-builder blocks in the site's own design. The same code renders a published page for
 * visitors (on the server) and the admin's live preview (in the browser), so what the editor sees
 * is what goes live. Client-safe: no server imports.
 *
 * Moved to the v1 design on 26 December 2026: the same type, grounds, buttons and motion as the
 * service pages (services-v1.css), with what only a block needs in blocks-v1.css under "bk-". The
 * fields are unchanged, so every saved page takes the new look as it is. Reveals wait for
 * SvMotion, which the public page mounts; the admin preview has none and simply stands.
 */

export type BlockContext = {
  testimonials?: Testimonial[];
  /** Homepage only: the homepage's own sections, rendered by the server. */
  sections?: Partial<Record<HomeSection, ReactNode>>;
  /** True in the admin preview: homepage sections show as labelled placeholders. */
  preview?: boolean;
};

type P = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" ? v : "");
const arr = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);

export function BlockList({ blocks, ctx = {} }: { blocks: Block[]; ctx?: BlockContext }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={b.id} block={b} first={i === 0} ctx={ctx} />
      ))}
    </>
  );
}

export function BlockView({ block, first = false, ctx = {} }: { block: Block; first?: boolean; ctx?: BlockContext }) {
  const p = block.props as P;
  switch (block.type) {
    case "hero":
      return <HeroBlock p={p} first={first} />;
    case "text":
      return <TextBlock p={p} />;
    case "richText":
      return (
        <Shell p={p}>
          <div className={p.width === "wide" ? "bk-rich" : "bk-rich bk-rich--narrow"} data-sv-reveal>
            {s(p.heading) ? <h2 className="sv-h2">{s(p.heading)}</h2> : null}
            <Markdown text={s(p.body)} />
          </div>
        </Shell>
      );
    case "imageText":
      return <ImageTextBlock p={p} />;
    case "cards":
      return <CardsBlock p={p} />;
    case "stats":
      return (
        <Shell p={p}>
          <Intro p={p} />
          <dl className="bk-stats">
            {arr<P>(p.items).map((item, i) => (
              <div key={i} data-sv-reveal style={{ "--i": i % 4 } as CSSProperties}>
                <dt>{s(item.label)}</dt>
                <dd>{s(item.value)}</dd>
              </div>
            ))}
          </dl>
        </Shell>
      );
    case "quote":
      return (
        <Shell p={p}>
          <figure className="bk-quote" data-sv-reveal>
            <blockquote>“{s(p.quote)}”</blockquote>
            {s(p.name) || s(p.role) ? (
              <figcaption>
                {s(p.name) ? <strong>{s(p.name)}</strong> : null}
                {s(p.role) ? <span>{s(p.role)}</span> : null}
              </figcaption>
            ) : null}
          </figure>
        </Shell>
      );
    case "faq":
      return (
        <Shell p={p}>
          <div className="bk-split">
            <Intro p={p} inline />
            <div className="sv-faq">
              {arr<P>(p.items).map((item, i) => (
                <details key={i} open={i === 0}>
                  <summary>
                    {s(item.question)}
                    <span className="sv-faq__icon" aria-hidden />
                  </summary>
                  <p className="sv-faq__a">{s(item.answer)}</p>
                </details>
              ))}
            </div>
          </div>
        </Shell>
      );
    case "image": {
      const pic = picture(p.picture);
      return (
        <Shell p={p} tight>
          <figure className={p.width === "narrow" ? "bk-figure bk-figure--narrow" : "bk-figure"} data-sv-reveal>
            {pic ? (
              <Image
                src={pic.src}
                alt={pic.alt || s(p.caption)}
                width={pic.width}
                height={pic.height}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="bk-figure__img"
              />
            ) : (
              <Placeholder>Choose a picture in the panel on the right.</Placeholder>
            )}
            {s(p.caption) ? <figcaption>{s(p.caption)}</figcaption> : null}
          </figure>
        </Shell>
      );
    }
    case "video": {
      const id = youtubeId(p.url);
      return (
        <Shell p={p}>
          <Intro p={p} />
          <figure className="bk-figure" data-sv-reveal>
            {id ? (
              <div className="bk-video">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
                  title={s(p.heading) || s(p.caption) || "Video"}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <Placeholder>Paste a YouTube link in the panel on the right.</Placeholder>
            )}
            {s(p.caption) ? <figcaption>{s(p.caption)}</figcaption> : null}
          </figure>
        </Shell>
      );
    }
    case "testimonials":
      return <ClientQuotes items={ctx.testimonials ?? shippedTestimonials} />;
    case "logos":
      return (
        <section
          id={s(p.anchor) || undefined}
          className={cn(toneClass(p.tone), "bk-logos")}
          data-theme={p.tone === "navy" ? "dark" : undefined}
        >
          <Container>
            {s(p.eyebrow) ? <p className="bk-label">{s(p.eyebrow)}</p> : null}
            <LogoMarquee clients={clients} />
          </Container>
        </section>
      );
    case "contact":
      return (
        <Shell p={p}>
          <div className="bk-split bk-split--even">
            <div>
              <Intro p={p} inline />
              {s(p.intro) ? <p className="sv-lede bk-after">{s(p.intro)}</p> : null}
              <p className="sv-body bk-after">
                Or email{" "}
                <a href={`mailto:${site.primaryEmail}`} className="bk-link">
                  {site.primaryEmail}
                </a>
              </p>
            </div>
            <div className="bk-form">
              <DemoForm />
            </div>
          </div>
        </Shell>
      );
    case "cta":
      if (p.style === "glass")
        return (
          <Shell p={{ tone: "subtle" }}>
            <div data-sv-reveal>
              <h2 className="sv-h2">{s(p.heading) || "Plan your next change."}</h2>
              {s(p.body) ? <p className="sv-lede bk-after">{s(p.body)}</p> : null}
              <Buttons p={p} />
            </div>
          </Shell>
        );
      return (
        <SvClosing
          heading={s(p.heading) || "Plan your next change."}
          body={s(p.body)}
          primary={{
            label: s(p.buttonLabel) || "Plan your next change",
            href: safeHref(p.buttonHref) ?? site.primaryCta.href,
          }}
          secondary={{ label: site.primaryEmail, href: `mailto:${site.primaryEmail}` }}
        />
      );
    case "spacer":
      return (
        <div aria-hidden className={toneClass(p.tone)} data-space={s(p.size) || "m"}>
          {p.line === "yes" ? (
            <Container>
              <hr className="bk-rule" />
            </Container>
          ) : null}
        </div>
      );
    case "section": {
      const key = s(p.section) as HomeSection;
      if (ctx.preview || !ctx.sections)
        return (
          <div className="bg-surface-subtle py-6">
            <Container>
              <div className="flex items-center justify-between rounded-2xl border-2 border-dashed border-border-strong/40 bg-surface px-6 py-8">
                <div>
                  <p className="label-caps text-gold">Homepage section</p>
                  <p className="mt-1 text-xl font-bold">{HOME_SECTIONS[key] ?? key}</p>
                </div>
                <p className="max-w-xs text-right text-sm text-foreground-muted">
                  Shown exactly as on the live homepage. Drag to move it.
                </p>
              </div>
            </Container>
          </div>
        );
      return <>{ctx.sections[key] ?? null}</>;
    }
  }
}

// ------------------------------------------------------------------ pieces

function toneClass(tone: unknown) {
  if (tone === "navy") return "sv sv--navy bk";
  if (tone === "subtle") return "sv sv--off bk";
  return "sv bk";
}

function Shell({ p, children, tight = false }: { p: P; children: ReactNode; tight?: boolean }) {
  return (
    <section
      id={s(p.anchor) || undefined}
      className={cn(toneClass(p.tone), tight && "bk--tight")}
      data-theme={p.tone === "navy" ? "dark" : undefined}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** The heading of a block, with its optional small label and side note. */
function Intro({ p, inline = false }: { p: P; inline?: boolean }) {
  if (!s(p.eyebrow) && !s(p.heading) && !s(p.note)) return null;
  return (
    <div className={cn("bk-head", !inline && "bk-head--above", s(p.note) && "bk-head--note")} data-sv-reveal>
      <div>
        {s(p.eyebrow) ? <p className="bk-label">{s(p.eyebrow)}</p> : null}
        {s(p.heading) ? <h2 className="sv-h2">{s(p.heading)}</h2> : null}
      </div>
      {s(p.note) ? <p className="sv-body">{s(p.note)}</p> : null}
    </div>
  );
}

function Buttons({ p }: { p: P }) {
  const one = safeHref(p.buttonHref);
  const two = safeHref(p.button2Href);
  const dark = p.tone === "navy";
  if (!(one && s(p.buttonLabel)) && !(two && s(p.button2Label))) return null;
  return (
    <div className="bk-actions">
      {one && s(p.buttonLabel) ? (
        <Link href={one} className={cn("sv-btn", dark ? "sv-btn--primary" : "sv-btn--ink")}>
          {s(p.buttonLabel)}
        </Link>
      ) : null}
      {two && s(p.button2Label) ? (
        <Link href={two} className={cn("sv-btn", dark ? "sv-btn--secondary" : "sv-btn--line")}>
          {s(p.button2Label)}
        </Link>
      ) : null}
    </div>
  );
}

type Pic = { src: string; alt: string; width: number; height: number; object: boolean };

/** A picture choice: a hero-library key, an uploaded image's URL, or a path on the site. */
export function picture(value: unknown): Pic | null {
  const v = s(value);
  if (!v) return null;
  const lib = (heroImages as Record<string, { src: string; alt: string; width: number; height: number }>)[v];
  if (lib) return { ...lib, object: true };
  if (/^https:\/\//.test(v) || v.startsWith("/"))
    return { src: v, alt: "", width: 1200, height: 800, object: /\.png(\?|$)/i.test(v) };
  return null;
}

function Media({ value, priority = false }: { value: unknown; priority?: boolean }) {
  const pic = picture(value);
  if (!pic) return null;
  return (
    <div className="bk-media" data-object={pic.object || undefined}>
      <Image
        src={pic.src}
        alt={pic.alt}
        width={pic.width}
        height={pic.height}
        priority={priority}
        sizes="(min-width: 1024px) 40vw, 90vw"
      />
    </div>
  );
}

function Placeholder({ children }: { children: ReactNode }) {
  return <div className="bk-placeholder">{children}</div>;
}

function HeroBlock({ p, first }: { p: P; first: boolean }) {
  const media = picture(p.picture) ? <Media value={p.picture} priority={first} /> : null;
  const Tag = first ? "h1" : "h2";
  const title = s(p.title) || "Headline";
  return (
    <section
      id={s(p.anchor) || undefined}
      className={cn(toneClass(p.tone), "bk-hero", first && "bk-hero--first")}
      data-theme={p.tone === "navy" ? "dark" : undefined}
    >
      <Container className={cn("bk-hero__grid", media && "bk-hero__grid--media")}>
        <div>
          {s(p.eyebrow) ? <p className="bk-label sv-enter">{s(p.eyebrow)}</p> : null}
          <Tag className={h1Class(title)} aria-label={title}>
            <Words text={title} />
          </Tag>
          {s(p.intro) ? <p className="sv-lede sv-enter">{s(p.intro)}</p> : null}
          <Buttons p={p} />
        </div>
        {media ? <div className="sv-enter">{media}</div> : null}
      </Container>
    </section>
  );
}

function TextBlock({ p }: { p: P }) {
  const href = safeHref(p.linkHref);
  return (
    <Shell p={p}>
      <div className="bk-split">
        <div>
          <Intro p={p} inline />
          {href && s(p.linkLabel) ? (
            <Link href={href} className="sv-more sv-more--after">
              {s(p.linkLabel)}
              <Arrow />
            </Link>
          ) : null}
        </div>
        <div className="bk-prose" data-sv-reveal>
          {arr<string>(p.paragraphs).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function ImageTextBlock({ p }: { p: P }) {
  return (
    <Shell p={p}>
      <div className="bk-pair" data-side={p.side === "right" ? "right" : "left"}>
        <div data-sv-reveal>
          {picture(p.picture) ? <Media value={p.picture} /> : <Placeholder>Choose a picture.</Placeholder>}
        </div>
        <div>
          <Intro p={p} inline />
          <div className="bk-prose bk-prose--even bk-after" data-sv-reveal>
            {arr<string>(p.paragraphs).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <Buttons p={p} />
        </div>
      </div>
    </Shell>
  );
}

/** Cards as open columns under a rule: a linked one lifts its rule and arrow, the rest stay still. */
function CardsBlock({ p }: { p: P }) {
  return (
    <Shell p={p}>
      <Intro p={p} />
      <ul className="bk-cards" data-layout={s(p.layout) || "grid3"}>
        {arr<P>(p.items).map((item, i) => {
          const href = safeHref(item.href);
          const pic = picture(item.picture);
          const bullets = arr<string>(item.bullets);
          const body = (
            <>
              {pic ? (
                <span className="bk-card__pic" data-object={pic.object || undefined}>
                  <Image
                    src={pic.src}
                    alt=""
                    width={pic.width}
                    height={pic.height}
                    sizes="(min-width: 1024px) 30vw, 90vw"
                  />
                </span>
              ) : null}
              <h3 className="sv-h3">{s(item.title)}</h3>
              {s(item.body) ? <span className="sv-body">{s(item.body)}</span> : null}
              {bullets.length ? (
                <span className="bk-card__list" role="list">
                  {bullets.map((b, k) => (
                    <span key={k} role="listitem">
                      {b}
                    </span>
                  ))}
                </span>
              ) : null}
              {href ? (
                <span className="bk-card__more">
                  {s(item.linkLabel) || <span className="sr-only">Read more</span>}
                  <Arrow />
                </span>
              ) : null}
            </>
          );
          return (
            <li key={i} data-sv-reveal style={{ "--i": i % 4 } as CSSProperties}>
              {href ? (
                <Link href={href} className="bk-card">
                  {body}
                </Link>
              ) : (
                <div className="bk-card">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

/** The approved client quotes as a row the visitor scrolls; it never moves by itself. */
function ClientQuotes({ items }: { items: Testimonial[] }) {
  if (!clientTestimonialsApproved || !items.length) return null;
  return (
    <Shell p={{ tone: "subtle" }}>
      <Intro p={{ heading: "What our clients say" }} />
      <ul className="bk-quotes" tabIndex={0} aria-label="Client quotes, scroll sideways for more">
        {items.map((item) => (
          <li key={item.slug} className="bk-quote bk-quote--card">
            <figure>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/** Labels for the builder's layer list. */
export function blockTitle(b: Block): string {
  const p = b.props as P;
  if (b.type === "section") return HOME_SECTIONS[s(p.section) as HomeSection] ?? "Homepage section";
  return s(p.title) || s(p.heading) || s(p.quote).slice(0, 50) || s(p.caption) || BLOCKS[b.type].label;
}
