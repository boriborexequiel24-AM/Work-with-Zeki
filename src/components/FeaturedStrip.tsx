"use client";

import { Fragment, useEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { Container, PauseButton } from "./ui";

/** Seconds for one full loop when nothing holds it. */
const LOOP = 75;
/** Space between cards (gap-4), also after the last one so the loop is even. */
const GAP = 16;

const wrap = (x: number, w: number) => (w ? ((x % w) + w) % w : x);

/**
 * The featured workflows, drifting left in a loop like the tools carousel. Unlike that
 * one it is moved by script, not CSS, so it can also be dragged or flicked either way and
 * stepped one card at a time with the arrows.
 *
 * Two copies sit side by side and the row is shifted by `offset`, which wraps at one
 * copy's width, so the loop has no seam. Both copies take clicks, since either can be the
 * one on screen. Only the first can be tabbed to or read out: the copy is aria-hidden and
 * its links and buttons are taken out of the tab order. (Not `inert`: that blocks clicks.)
 *
 * It stops while the pointer is over it, while a card has keyboard focus, during a drag,
 * when paused, and for reduced motion. It only runs while on screen.
 */
export function FeaturedStrip<T>({
  items,
  label,
  keyOf,
  renderItem,
}: {
  items: T[];
  label: string;
  keyOf: (item: T) => string;
  /** One card, as an `<li>`. */
  renderItem: (item: T) => ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const viewRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const copyRef = useRef<HTMLUListElement>(null);
  const labelRef = useRef<HTMLHeadingElement>(null);
  const state = useRef({
    offset: 0,
    copyW: 0,
    step: 0,
    paused: false,
    hover: false,
    focus: false,
    reduce: false,
    // Set while a click would end a drag, so it doesn't open the card under the pointer.
    moved: false,
    drag: null as null | { id: number; x: number; from: number; moved: boolean; v: number; t: number; lastX: number },
    anim: null as null | { from: number; delta: number; start: number; dur: number },
    kick: () => {},
  });

  useEffect(() => {
    state.current.paused = paused;
  }, [paused]);

  useEffect(() => {
    copyRef.current?.querySelectorAll<HTMLElement>("a, button").forEach((el) => (el.tabIndex = -1));
  }, [items]);

  // Where the page content starts, so a stepped card lines up with the heading.
  const contentLeft = () => {
    const view = viewRef.current;
    const lab = labelRef.current;
    return view && lab ? lab.getBoundingClientRect().left - view.getBoundingClientRect().left : 0;
  };

  useEffect(() => {
    const view = viewRef.current;
    const row = rowRef.current;
    const strip = stripRef.current;
    if (!view || !row || !strip) return;
    const st = state.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    st.reduce = motion.matches;
    const onMotion = () => (st.reduce = motion.matches);
    motion.addEventListener("change", onMotion);

    const apply = () => {
      row.style.transform = `translate3d(${-st.offset}px, 0, 0)`;
    };
    const measure = () => {
      st.copyW = strip.offsetWidth;
      const card = strip.firstElementChild as HTMLElement | null;
      st.step = card ? card.offsetWidth + GAP : 0;
      st.offset = wrap(st.offset, st.copyW);
      apply();
    };
    measure();
    // Start with the first card under the heading, and the last one peeking in on the left.
    st.offset = wrap(-contentLeft(), st.copyW);
    apply();

    let raf = 0;
    let last = 0;
    let onScreen = false;
    const frame = (t: number) => {
      raf = 0;
      // Capped, so coming back to the tab doesn't jump it along.
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      if (st.anim) {
        const p = Math.min(1, (t - st.anim.start) / st.anim.dur);
        st.offset = wrap(st.anim.from + st.anim.delta * (1 - (1 - p) ** 3), st.copyW);
        if (p === 1) st.anim = null;
      } else if (!st.drag && !st.hover && !st.focus && !st.paused && !st.reduce) {
        st.offset = wrap(st.offset + (st.copyW / LOOP) * dt, st.copyW);
      }
      apply();
      if (onScreen) raf = requestAnimationFrame(frame);
    };
    st.kick = () => {
      if (!raf && onScreen) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const ro = new ResizeObserver(measure);
    ro.observe(strip);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) st.kick();
    });
    io.observe(view);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  // One card along, ending with a card lined up under the heading.
  function step(dir: 1 | -1) {
    const st = state.current;
    if (!st.step) return;
    const left = contentLeft();
    const pos = (st.offset + left) / st.step;
    const k = dir > 0 ? Math.floor(pos + 0.01) + 1 : Math.ceil(pos - 0.01) - 1;
    st.anim = { from: st.offset, delta: k * st.step - left - st.offset, start: performance.now(), dur: st.reduce ? 1 : 300 };
    st.kick();
  }

  // Drag with a mouse, a finger or a pen. The view lets the page scroll vertically
  // (touch-action: pan-y), so on a phone only a sideways swipe moves the strip.
  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = state.current;
    st.anim = null;
    st.drag = { id: e.pointerId, x: e.clientX, from: st.offset, moved: false, v: 0, t: e.timeStamp, lastX: e.clientX };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const st = state.current;
    const d = st.drag;
    const view = viewRef.current;
    if (!d || !view || e.pointerId !== d.id) return;
    // The button came up outside the window before the pointer was captured.
    if (e.pointerType === "mouse" && e.buttons === 0) return endDrag(e);
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      st.moved = true;
      view.dataset.dragging = "";
      view.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    // Recent speed, for the flick at the end.
    const dt = e.timeStamp - d.t;
    if (dt > 0) d.v = 0.8 * ((e.clientX - d.lastX) / dt) + 0.2 * d.v;
    d.t = e.timeStamp;
    d.lastX = e.clientX;
    st.offset = wrap(d.from - dx, st.copyW);
    st.kick();
  }

  function endDrag(e: PointerEvent<HTMLDivElement>) {
    const st = state.current;
    const d = st.drag;
    const view = viewRef.current;
    if (!d || !view || e.pointerId !== d.id) return;
    st.drag = null;
    delete view.dataset.dragging;
    if (view.hasPointerCapture(e.pointerId)) view.releasePointerCapture(e.pointerId);
    // A flick carries on and slows down. The ease-out starts at 3x its average speed.
    const fresh = e.timeStamp - d.t < 80;
    if (d.moved && fresh && Math.abs(d.v) > 0.2 && !st.reduce) {
      const delta = Math.max(-st.copyW / 2, Math.min(st.copyW / 2, (-d.v * 600) / 3));
      st.anim = { from: st.offset, delta, start: performance.now(), dur: 600 };
      st.kick();
    }
    setTimeout(() => (st.moved = false), 0);
  }

  // A card tabbed to off screen is brought into view, and the strip holds still for it.
  // Only for keyboard focus: a click focuses too, and shouldn't leave the strip stopped.
  function onFocus(e: FocusEvent<HTMLDivElement>) {
    const st = state.current;
    if (!(e.target as HTMLElement).matches(":focus-visible")) return;
    st.focus = true;
    const card = (e.target as HTMLElement).closest("li");
    const view = viewRef.current;
    if (!card || !view || !stripRef.current?.contains(card)) return;
    const r = card.getBoundingClientRect();
    const v = view.getBoundingClientRect();
    if (r.left < v.left || r.right > v.right) {
      st.anim = null;
      st.offset = Math.max(0, card.offsetLeft - contentLeft());
      st.kick();
    }
  }

  function onBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) state.current.focus = false;
  }

  const strip = (copy?: boolean) => (
    <ul
      ref={copy ? copyRef : stripRef}
      aria-hidden={copy}
      className="flex min-w-full shrink-0 items-stretch gap-4 pr-4"
    >
      {items.map((item) => (
        <Fragment key={keyOf(item)}>{renderItem(item)}</Fragment>
      ))}
    </ul>
  );

  return (
    <>
      <Container className="mb-5 flex items-center justify-between gap-6">
        <h3 ref={labelRef} className="font-mono text-xs tracking-wider text-subtle uppercase">
          {label}
        </h3>
        <div className="flex items-center gap-2">
          <ArrowButton dir="prev" onClick={() => step(-1)} />
          <ArrowButton dir="next" onClick={() => step(1)} />
          <PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} what="featured workflows" />
        </div>
      </Container>

      <div
        ref={viewRef}
        data-reveal=""
        role="region"
        aria-label={label}
        onPointerEnter={(e) => e.pointerType === "mouse" && (state.current.hover = true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && (state.current.hover = false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (state.current.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onFocus={onFocus}
        onBlur={onBlur}
        style={{ touchAction: "pan-y" }}
        className="cursor-grab overflow-hidden py-2 data-dragging:cursor-grabbing data-dragging:select-none"
      >
        <div ref={rowRef} className="flex will-change-transform">
          {strip()}
          {strip(true)}
        </div>
      </div>
    </>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  const prev = dir === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={prev ? "Previous workflow" : "Next workflow"}
      className="grid size-11 place-items-center md:size-9 rounded-full border border-line-strong text-fg press hover:bg-fg hover:text-bg"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d={prev ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
