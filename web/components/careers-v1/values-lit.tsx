"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

/**
 * Our values as one sentence, set large: "We value customer focus, inclusion, ..." Each value
 * lights in turn as the sentence scrolls through the view.
 *
 * The page's one scroll-linked moment. Only colour changes, through a variable on each value, so
 * it costs nothing to lay out. Without script, or under reduced motion, every value stands lit.
 */
export function ValuesLit({ id, lead, values }: { id: string; lead: string; values: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const line = ref.current;
    if (!line || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const items = Array.from(line.querySelectorAll<HTMLElement>(".cr-value"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = line.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 as the sentence's top reaches 75% of the view, 1 as its bottom reaches 55%
      const p = (vh * 0.75 - box.top) / Math.max(1, box.height + vh * 0.2);
      const lit = Math.max(0, Math.min(1, p)) * items.length;
      items.forEach((el, i) => el.style.setProperty("--lit", String(Math.max(0, Math.min(1, lit - i)))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const last = values.length - 1;
  return (
    <h2 id={id} ref={ref} className="cr-values" data-sv-reveal>
      <span className="cr-values__lead">{lead}</span>{" "}
      {values.map((value, i) => (
        <Fragment key={value}>
          <span className="cr-value" style={{ "--lit": 1 } as CSSProperties}>
            {value}
            {i < last - 1 ? "," : i === last ? "." : " and"}
          </span>
          {i < last ? " " : null}
        </Fragment>
      ))}
    </h2>
  );
}
