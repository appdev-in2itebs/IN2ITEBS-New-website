/**
 * The movement behind the showcases beside the Our work, Insights and Careers headlines (owner,
 * 26 Dec 2026: "the thing beside the main hero should be scrollable and moving").
 *
 * One number, `p`, says which card is in front: 2 is the third card, 2.4 is four tenths of the way
 * from it to the fourth. Its own step every few seconds, a drag, a two-finger swipe, the arrows and
 * a click on a waiting card all only move `p`, so any of them can take over from another half way.
 * Each card is told how far it is from the front (`--d`: 0 in front, 1 next in line, -1 just gone)
 * and its stylesheet draws it there. That is how three pages share this file and look nothing alike.
 *
 * Nothing runs while the row is at rest: a timer waits out the hold, and frames are only asked for
 * while something moves.
 */

/** Position, speed (cards a second) and whether it has come to rest, `t` seconds after the start. */
export type Motion = (t: number) => { at: number; speed: number; done: boolean };

/** The showcase's own step, from rest: it gathers speed gently and takes its time to settle. */
export function glide(from: number, to: number, pace = 5.4): Motion {
  return (t) => {
    const x = pace * t;
    const left = Math.exp(-x) * (1 + x + (x * x) / 2);
    return {
      at: to + (from - to) * left,
      speed: (to - from) * pace * ((x * x) / 2) * Math.exp(-x),
      done: left < 0.0008,
    };
  };
}

/** The answer to a visitor: a spring that carries on at the speed it was let go and never overshoots. */
export function spring(from: number, to: number, speed = 0, stiffness = 9.5): Motion {
  const gap = from - to;
  // faster than this towards the target and it would swing past it
  const limit = stiffness * Math.abs(gap);
  const start = gap > 0 ? Math.max(speed, -limit) : Math.min(speed, limit);
  const push = start + stiffness * gap;
  return (t) => {
    const fade = Math.exp(-stiffness * t);
    const off = (gap + push * t) * fade;
    const v = (push - stiffness * (gap + push * t)) * fade;
    return { at: to + off, speed: v, done: Math.abs(off) < 0.0008 && Math.abs(v) < 0.01 };
  };
}

/** Distance from the front, going round: from `-back` (gone past the front) up to `count - back`. */
export function around(d: number, count: number, back: number) {
  const span = (((d + back) % count) + count) % count;
  return span - back;
}

/** Pixels a card travels to move up one place: at the front, and further back where they sit closer. */
export type Pitch = { front: number; waiting: number };

const toPixels = (d: number, { front, waiting }: Pitch) => (d <= 1 ? d * front : front + (d - 1) * waiting);
const toPlaces = (x: number, { front, waiting }: Pitch) => (x <= front ? x / front : 1 + (x - front) / waiting);

/** Where a card held at `d` ends up once the pointer has moved it `dx` pixels: it stays under the pointer. */
export const pulled = (d: number, dx: number, pitch: Pitch) => toPlaces(toPixels(d, pitch) + dx, pitch);

/** The card a letting-go is heading for: the flick carries on for `carry` seconds, and a short pull counts. */
export function landing(p: number, speed: number, from: number, carry: number) {
  const gone = Math.abs(p - from);
  const lean = gone > 0.02 && gone < 0.5 ? Math.sign(p - from) * 0.24 : 0;
  const near = Math.round(p);
  return Math.max(near - 3, Math.min(near + 3, Math.round(p + speed * carry + lean)));
}
/** Seconds of carry. Cards that sit close together get less, or one flick would run past several. */
const carryFor = (pitch: Pitch) => 0.17 * Math.min(1, pitch.front / 300);

/** Which card lies on top: the one leaving, then the front, then the rest; or outwards from the front. */
export const layer = (d: number, back: number) => Math.round(200 - (back > 1 ? Math.abs(d) : d) * 10);

const SLOP = { mouse: 5, touch: 9 }; // pixels before a press becomes a drag

export type ShowcaseState = {
  /** The card in front. */
  front: number;
  /** Counts the holds, so the ring round the pause button can start afresh. */
  turn: number;
  /** The hold is counting down to the next step. */
  counting: boolean;
  /** Between two cards. */
  moving: boolean;
};

export type Showcase = {
  /** Move on by so many cards, from wherever it is heading now. */
  step: (by: number) => number;
  /** The visitor's own pause and play. */
  play: (on: boolean) => void;
  destroy: () => void;
};

export function createShowcase({
  root,
  stage,
  cards,
  ruler,
  back,
  seen,
  hold,
  onState,
}: {
  /** The whole region, controls included: keyboard focus inside it holds the movement. */
  root: HTMLElement;
  /** The part that is dragged, swiped and hovered. */
  stage: HTMLElement;
  cards: HTMLElement[];
  /** As wide as a front card's travel and as tall as a waiting card's, so CSS owns the sizes. */
  ruler: HTMLElement;
  /** How far past the front a card is drawn before it joins the far end. */
  back: number;
  /** How far from the front a card can still be seen; without it, as far as the window's right edge. */
  seen?: number;
  /** Milliseconds a card stays in front. */
  hold: number;
  onState: (state: ShowcaseState) => void;
}): Showcase {
  const count = cards.length;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;

  let p = 0;
  let speed = 0;
  let target = 0;
  let motion: Motion | null = null;
  let since: number | null = null;
  let raf = 0;
  const state: ShowcaseState = { front: 0, turn: 0, counting: false, moving: false };
  const tell = (change: Partial<ShowcaseState>) => {
    if ((Object.keys(change) as (keyof ShowcaseState)[]).every((k) => state[k] === change[k])) return;
    Object.assign(state, change);
    onState({ ...state });
  };

  const measure = (): Pitch => ({ front: ruler.offsetWidth || 320, waiting: ruler.offsetHeight || 320 });

  /* ------------------------------------------------------------ drawing */
  const drawn: number[] = cards.map(() => NaN);
  // cards further back than this are out of sight, so they are left where they are until they near it
  let sight = seen ?? count;
  const look = () => {
    if (seen) return;
    const pitch = measure();
    const room = window.innerWidth - stage.getBoundingClientRect().left - pitch.front;
    sight = Math.max(2, 2 + Math.ceil(room / pitch.waiting));
  };
  const draw = () => {
    for (let i = 0; i < count; i++) {
      const d = Math.max(-sight, Math.min(sight, around(i - p, count, back)));
      if (Math.abs(d - drawn[i]) < 0.0002) continue;
      drawn[i] = d;
      cards[i].style.setProperty("--d", d.toFixed(4));
      cards[i].style.zIndex = String(layer(d, back));
    }
    tell({ front: ((Math.round(p) % count) + count) % count });
  };
  const frame = (now: number) => {
    raf = 0;
    if (motion) {
      since ??= now;
      const next = motion((now - since) / 1000);
      p = next.done ? target : next.at;
      speed = next.done ? 0 : next.speed;
      if (next.done) {
        motion = null;
        p = target = ((target % count) + count) % count;
        left = hold;
        tell({ moving: false, turn: state.turn + 1 });
        wait();
      }
    }
    draw();
    if (motion) ask();
  };
  const ask = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const move = (to: number, how: (from: number, to: number) => Motion) => {
    target = to;
    if (calm.matches) {
      // no travel: the new card is simply there, and the stylesheet fades it in
      motion = null;
      p = target = ((to % count) + count) % count;
      speed = 0;
      left = hold;
      draw();
      tell({ moving: false, turn: state.turn + 1 });
      return;
    }
    motion = how(p, to);
    since = null;
    tell({ moving: true });
    wait();
    ask();
  };
  const settle = (to: number, v = 0) =>
    // several cards at once take a little longer, or they would only flicker past
    move(to, (from) => spring(from, to, v, 9.5 / (1 + 0.16 * Math.max(0, Math.abs(to - from) - 1))));
  const stop = () => {
    motion = null;
    speed = 0;
  };

  /* ------------------------------------------------------------ the hold between its own steps */
  const held = { paused: false, over: false, focus: false, hand: false, away: true, hidden: document.hidden };
  let left = Math.min(hold, 2600); // the first step comes soon, so it is plain that the row moves
  let began = 0;
  let timer = 0;
  const wait = () => {
    const free = count > 1 && !motion && !calm.matches && !Object.values(held).some(Boolean);
    if (free && !timer) {
      began = performance.now();
      timer = window.setTimeout(
        () => {
          timer = 0;
          move(target + 1, glide);
        },
        Math.max(left, 700),
      );
    } else if (!free && timer) {
      clearTimeout(timer);
      timer = 0;
      left -= performance.now() - began;
    }
    tell({ counting: Boolean(timer) });
  };
  const holdFor = (why: keyof typeof held, on: boolean) => {
    if (held[why] === on) return;
    held[why] = on;
    wait();
  };

  /* ------------------------------------------------------------ drag and swipe */
  const cardAt = (node: EventTarget | null) => cards.findIndex((card) => node instanceof Node && card.contains(node));
  let press: {
    id: number;
    x: number;
    from: number;
    grip: number;
    pitch: Pitch;
    dragging: boolean;
    trail: { t: number; p: number }[];
  } | null = null;
  let dragged = false;

  stage.addEventListener(
    "pointerdown",
    (e) => {
      dragged = false;
      if (e.button !== 0 || count < 2 || press) return;
      // the card in front, and anything beside it, is held by the seam to its right
      const card = cardAt(e.target);
      const d = card < 0 ? 0 : around(card - p, count, back);
      press = {
        id: e.pointerId,
        x: e.clientX,
        from: p,
        grip: d < 0.6 ? 0 : d,
        pitch: measure(),
        dragging: false,
        trail: [],
      };
      stop(); // a press catches it where it is, even half way
      holdFor("hand", true);
    },
    { signal },
  );
  stage.addEventListener(
    "pointermove",
    (e) => {
      if (!press || e.pointerId !== press.id) return;
      if (!press.dragging) {
        const far = e.clientX - press.x;
        const slop = e.pointerType === "mouse" ? SLOP.mouse : SLOP.touch;
        if (Math.abs(far) < slop) return;
        press.dragging = dragged = true;
        press.x += Math.sign(far) * slop; // so the row does not jump by the slop
        stage.setPointerCapture(e.pointerId);
        root.dataset.grab = "";
        tell({ moving: true });
      }
      p = press.from + press.grip - pulled(press.grip, e.clientX - press.x, press.pitch);
      press.trail.push({ t: e.timeStamp, p });
      if (press.trail.length > 12) press.trail.shift();
      ask();
    },
    { signal },
  );
  const letGo = (e: PointerEvent) => {
    if (!press || e.pointerId !== press.id) return;
    const { trail, from, dragging, pitch } = press;
    press = null;
    delete root.dataset.grab;
    let v = 0;
    const last = trail[trail.length - 1];
    const first = trail.find((s) => last && last.t - s.t < 90);
    // a finger that has stopped before lifting has no speed to hand on
    if (first && last && last.t > first.t && e.timeStamp - last.t < 60) {
      v = ((last.p - first.p) / (last.t - first.t)) * 1000;
    }
    held.hand = false;
    settle(dragging && e.type === "pointerup" ? landing(p, v, from, carryFor(pitch)) : Math.round(p), v);
  };
  // on the window: a press that never became a drag may be let go of anywhere
  window.addEventListener("pointerup", letGo, { signal });
  window.addEventListener("pointercancel", letGo, { signal });
  stage.addEventListener("dragstart", (e) => e.preventDefault(), { signal });

  // The end of a drag is not a click, and a click on a waiting card brings it to the front. A click
  // with a modifier key, or one made by a screen reader (no pointer behind it), follows the link.
  stage.addEventListener(
    "click",
    (e) => {
      const card = cardAt(e.target);
      const waiting = card >= 0 && card !== state.front;
      if (!dragged && (!waiting || e.detail === 0 || e.metaKey || e.ctrlKey || e.shiftKey)) return;
      e.preventDefault();
      e.stopPropagation();
      if (!dragged) settle(Math.round(p + around(card - p, count, back)), speed);
      dragged = false;
    },
    { capture: true, signal },
  );

  /* ------------------------------------------------------------ two fingers, or a sideways wheel */
  // Up and down always belongs to the page. A trackpad goes on sending movement after the fingers
  // lift; once it is clearly running down, the spring takes over at that speed and the rest of it is
  // left alone, so the row comes to rest on a card instead of creeping up to it.
  const roll = { last: -1e4, page: -1e4, size: 0, peak: 0, falling: 0, v: 0, from: 0, spent: false, quiet: 0 };
  const endRoll = () => {
    clearTimeout(roll.quiet);
    roll.spent = true;
    held.hand = false;
    settle(landing(p, roll.v, roll.from, carryFor(measure()) * 0.6), roll.v);
  };
  stage.addEventListener(
    "wheel",
    (e) => {
      if (count < 2 || e.ctrlKey) return;
      // whichever way a movement starts, it stays the row's or the page's until it stops
      const x = Math.abs(e.deltaX);
      const y = Math.abs(e.deltaY);
      const across =
        e.timeStamp - roll.last < 140 ? x * 2 > y : e.timeStamp - roll.page < 140 ? x > 6 && x > y * 3 : x > y;
      if (!across) {
        roll.page = e.timeStamp;
        return;
      }
      if (e.cancelable) e.preventDefault(); // or the browser turns it into Back
      const dx = e.deltaX * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 400 : 1);
      const size = Math.abs(dx);
      const gap = e.timeStamp - roll.last;
      const fresh = gap > 140 || (roll.spent && size > roll.size * 1.6 + 4);
      if (fresh) {
        Object.assign(roll, { peak: 0, falling: 0, v: 0, from: p, spent: false });
        stop();
        held.hand = true;
        tell({ moving: true });
        wait();
      }
      roll.falling = size < roll.size ? roll.falling + 1 : size > roll.size ? 0 : roll.falling;
      roll.peak = Math.max(roll.peak, size);
      roll.size = size;
      roll.last = e.timeStamp;
      if (roll.spent) return;

      const by = dx / measure().front;
      p += by;
      if (!fresh && gap > 0) roll.v += ((by / gap) * 1000 - roll.v) * 0.4;
      ask();
      clearTimeout(roll.quiet);
      if (roll.falling >= 4 && size < roll.peak * 0.72) endRoll();
      else {
        roll.quiet = window.setTimeout(() => {
          roll.v = 0;
          endRoll();
        }, 110);
      }
    },
    { passive: false, signal },
  );

  /* ------------------------------------------------------------ what holds it still */
  stage.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && holdFor("over", true), { signal });
  stage.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && holdFor("over", false), { signal });
  root.addEventListener(
    "focusin",
    (e) => holdFor("focus", e.target instanceof Element && e.target.matches(":focus-visible")),
    { signal },
  );
  root.addEventListener(
    "focusout",
    (e) => !(e.relatedTarget instanceof Node && root.contains(e.relatedTarget)) && holdFor("focus", false),
    { signal },
  );
  document.addEventListener("visibilitychange", () => holdFor("hidden", document.hidden), { signal });
  calm.addEventListener("change", wait, { signal });
  const onScreen = new IntersectionObserver(([entry]) => holdFor("away", !entry.isIntersecting), { threshold: 0.35 });
  onScreen.observe(stage);
  look();
  window.addEventListener(
    "resize",
    () => {
      look();
      draw();
    },
    { signal },
  );

  return {
    step(by) {
      const to = (motion ? target : Math.round(p)) + by;
      settle(to, speed);
      return ((to % count) + count) % count;
    },
    play: (on) => holdFor("paused", !on),
    destroy() {
      events.abort();
      onScreen.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      clearTimeout(roll.quiet);
    },
  };
}
