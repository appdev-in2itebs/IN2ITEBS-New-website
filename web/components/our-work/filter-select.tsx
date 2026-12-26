"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type FilterOption<T extends string> = { id: T; name: string; count: number };

/**
 * A select-only combobox for the Our work filters (WAI-ARIA APG pattern): focus stays on the
 * trigger and the highlighted option is announced through aria-activedescendant.
 *
 * Mouse: click opens and closes, an option picks, a press outside closes.
 * Keys, closed: ArrowDown, ArrowUp, Enter, Space and Alt+ArrowDown open; Home and End open on the
 * first or last option; typing letters opens on the first match.
 * Keys, open: arrows, Home, End, PageUp and PageDown move; Enter or Space picks and closes;
 * Tab picks and moves on; Escape closes without a change; typing jumps to a match.
 *
 * Each option carries how many clients it would show given the other filters. An option with none
 * is shown dimmed and cannot be picked, unless it is the current value.
 */
export function FilterSelect<T extends string>({
  label,
  allLabel,
  allCount,
  value,
  options,
  onChange,
}: {
  label: string;
  allLabel: string;
  allCount: number;
  value: T | "";
  options: FilterOption<T>[];
  onChange: (value: T | "") => void;
}) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const listId = `${uid}-list`;
  const optId = (i: number) => `${uid}-opt-${i}`;

  // index 0 is "All …", then the options in order
  const items: { id: T | ""; name: string; count: number }[] = [
    { id: "", name: allLabel, count: allCount },
    ...options,
  ];
  const selected = Math.max(
    0,
    items.findIndex((o) => o.id === value),
  );
  const usable = (i: number) => i === selected || items[i].id === "" || items[i].count > 0;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selected);
  const [side, setSide] = useState<"bottom" | "top">("bottom");
  // a menu opened from the keyboard appears at once; one opened by pointer eases in
  const [instant, setInstant] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });

  const show = useCallback((start: number, byKey: boolean) => {
    // open upwards only when the menu would not fit below and there is more room above
    const box = root.current?.getBoundingClientRect();
    const menu = list.current;
    if (box && menu) {
      const needed = Math.min(menu.scrollHeight, parseFloat(getComputedStyle(menu).maxHeight) || 360) + 16;
      const below = window.innerHeight - box.bottom;
      setSide(below < needed && box.top > below ? "top" : "bottom");
    }
    setInstant(byKey);
    setActive(start);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const pick = (i: number) => {
    if (!usable(i)) return;
    onChange(items[i].id);
    setOpen(false);
  };

  // a press anywhere outside closes the menu
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  // keep the highlighted option in view inside the list, without scrolling the page
  useEffect(() => {
    if (!open || !list.current) return;
    const el = list.current.children[active] as HTMLElement | undefined;
    if (!el) return;
    const box = list.current;
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 6;
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight)
      box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 6;
  }, [open, active]);

  const step = (from: number, by: number) => {
    let i = from;
    for (let n = 0; n < items.length; n++) {
      const next = Math.min(items.length - 1, Math.max(0, i + by));
      if (next === i) break;
      i = next;
      if (usable(i)) return i;
    }
    return usable(i) ? i : from;
  };
  const first = () => step(-1, 1);
  const last = () => step(items.length, -1);

  const match = (key: string) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 600 ? key : t.text + key;
    t.at = now;
    const text = t.text.toLowerCase();
    // a new letter looks after the current option; a longer word keeps refining from it
    const from = (open ? active : selected) + (t.text.length > 1 ? 0 : 1);
    for (let n = 0; n < items.length; n++) {
      const j = (from + n) % items.length;
      if (usable(j) && items[j].name.toLowerCase().startsWith(text)) return j;
    }
    return -1;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const { key, altKey } = e;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        e.preventDefault();
        show(selected, true);
      } else if (key === "Home" || key === "End") {
        e.preventDefault();
        show(key === "Home" ? first() : last(), true);
      } else if (key.length === 1 && !e.metaKey && !e.ctrlKey && !altKey) {
        const i = match(key);
        if (i >= 0) show(i, true);
      }
      return;
    }
    switch (key) {
      case "ArrowDown":
        e.preventDefault();
        if (!altKey) setActive((i) => step(i, 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        if (altKey) pick(active);
        else setActive((i) => step(i, -1));
        return;
      case "Home":
        e.preventDefault();
        setActive(first());
        return;
      case "End":
        e.preventDefault();
        setActive(last());
        return;
      case "PageDown":
        e.preventDefault();
        setActive((i) => step(Math.min(items.length - 1, i + 9), 1));
        return;
      case "PageUp":
        e.preventDefault();
        setActive((i) => step(Math.max(0, i - 9), -1));
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        pick(active);
        return;
      case "Tab":
        pick(active);
        return;
      case "Escape":
        e.preventDefault();
        close();
        return;
      default:
        if (key.length === 1 && !e.metaKey && !e.ctrlKey && !altKey) {
          const i = match(key);
          if (i >= 0) setActive(i);
        }
    }
  };

  return (
    <div
      ref={root}
      className="ow-select"
      data-open={open ? "" : undefined}
      data-side={side}
      data-instant={instant ? "" : undefined}
      data-set={value ? "" : undefined}
    >
      <span id={labelId} className="sr-only">
        {label}
      </span>
      <button
        type="button"
        role="combobox"
        className="ow-select__trigger"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optId(active) : undefined}
        onClick={() => (open ? close() : show(selected, false))}
        onKeyDown={onKeyDown}
        onBlur={(e) => {
          if (!root.current?.contains(e.relatedTarget as Node)) close();
        }}
      >
        <span className="ow-select__value">{items[selected].name}</span>
        <svg className="ow-select__chevron" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>
      <ul
        ref={list}
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        className="ow-select__menu"
        // keep focus on the trigger while the pointer picks
        onMouseDown={(e) => e.preventDefault()}
      >
        {items.map((o, i) => (
          <li
            key={o.id || "all"}
            id={optId(i)}
            role="option"
            aria-selected={i === selected}
            aria-disabled={usable(i) ? undefined : true}
            data-active={open && i === active ? "" : undefined}
            className="ow-select__option"
            onPointerMove={() => usable(i) && i !== active && setActive(i)}
            onClick={() => pick(i)}
          >
            <span className="ow-select__name">{o.name}</span>
            <span className="ow-select__n">{o.count}</span>
            <svg className="ow-select__check" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4.5 10.5l3.5 3.5 7.5-8" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
