"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { glide } from "@/lib/glide";

/**
 * One item per slide, with a tab for each item above the card. Used by the AI apps.
 *
 * The track is a native horizontal scroll with snap points, so a finger swipe and a
 * trackpad work without any code. Mouse drag, the arrow keys, the tabs and the arrow
 * buttons are added here. Nothing inside a slide may swipe, so the two never compete for
 * the same gesture.
 *
 * While a programmatic scroll is animating, onScroll is ignored, otherwise the
 * half-way positions would flick the active tab back.
 *
 * A click glides to the next slide in 300ms. The keyboard (arrow keys, Home, End, Tab into
 * a slide) switches at once: motion on a key press only makes it feel slow.
 */
export function Carousel<T>({
  items,
  id,
  label,
  tab,
  slideClassName,
  renderSlide,
  className,
  style,
}: {
  items: T[];
  /** Prefix for the tab and slide ids, so two carousels on one page don't clash. */
  id: string;
  /** What the carousel holds, for screen readers. */
  label: string;
  /** The tab's text, and the key of the item. */
  tab: (item: T) => string;
  slideClassName: (item: T) => string;
  renderSlide: (item: T, i: number) => ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const animatingRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelGlideRef = useRef(() => {});
  const dragRef = useRef({ active: false, moved: false, startX: 0, startLeft: 0, startIndex: 0 });
  const [index, setIndex] = useState(0);

  // Scrolling is over: take the active item from where the track really is. A swipe may
  // have interrupted the animation and landed somewhere else.
  const settle = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    animatingRef.current = false;
    const track = trackRef.current;
    if (!track || dragRef.current.moved || track.clientWidth === 0) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }, []);

  // Stops a glide where it is and gives the snap points back.
  const stopGlide = useCallback(() => {
    cancelGlideRef.current();
    cancelGlideRef.current = () => {};
    if (trackRef.current) delete trackRef.current.dataset.gliding;
  }, []);

  const goTo = useCallback(
    (i: number, instant = false) => {
      const track = trackRef.current;
      if (!track) return;
      const next = Math.max(0, Math.min(items.length - 1, i));
      setIndex(next);
      stopGlide();

      animatingRef.current = true;
      if (timerRef.current) clearTimeout(timerRef.current);
      // scrollend normally settles it. This is for browsers without that event, and for
      // when there is nothing to scroll.
      timerRef.current = setTimeout(settle, 1200);

      const left = next * track.clientWidth;
      if (instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        track.scrollTo({ left, behavior: "instant" });
        return;
      }
      // Snap points off while it moves, or the browser snaps each frame back into place.
      track.dataset.gliding = "";
      cancelGlideRef.current = glide(
        () => track.scrollLeft,
        (x) => (track.scrollLeft = x),
        left,
        300,
        () => {
          delete track.dataset.gliding;
          settle();
        },
      );
    },
    [items.length, settle, stopGlide],
  );

  // A glide still running when the carousel goes away stops with it.
  useEffect(() => () => cancelGlideRef.current(), []);

  // When the tabs don't all fit, the row scrolls to keep the active one in view.
  // Only the row moves: scrollIntoView could scroll the page too.
  useEffect(() => {
    const row = tabsRef.current;
    const t = row?.children[index];
    if (!row || !t) return;
    const r = row.getBoundingClientRect();
    const b = t.getBoundingClientRect();
    if (b.left < r.left) row.scrollLeft -= r.left - b.left;
    else if (b.right > r.right) row.scrollLeft += b.right - r.right;
  }, [index]);

  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || animatingRef.current || dragRef.current.moved || track.clientWidth === 0) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  }, []);

  // Mouse drag. Touch already scrolls natively, so only a mouse is handled here. The
  // pointer is captured only once it has really moved, so a plain click on a link or a
  // picture still reaches it.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // A finger or the mouse takes over from a glide that is still running.
    stopGlide();
    const track = trackRef.current;
    if (!track || e.pointerType !== "mouse" || e.button !== 0) return;
    dragRef.current = { active: true, moved: false, startX: e.clientX, startLeft: track.scrollLeft, startIndex: index };
  };

  // `data-dragging` is written straight onto the node, so every way a drag can end has
  // to come through here. Miss one and the track keeps snap-none and the grab cursor.
  const endDrag = (track: HTMLDivElement, pointerId: number) => {
    dragRef.current.active = false;
    delete track.dataset.dragging;
    if (track.hasPointerCapture(pointerId)) track.releasePointerCapture(pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.active) return;

    // No button is down any more. The pointer left the track before it was captured and
    // was released out there, so the pointerup never reached us. Without this the drag
    // stays open and the next hover over the carousel scrolls it.
    if (e.buttons === 0) {
      endDrag(track, e.pointerId);
      drag.moved = false;
      return;
    }

    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      track.dataset.dragging = "";
      track.setPointerCapture(e.pointerId);
    }
    if (drag.moved) track.scrollLeft = drag.startLeft - dx;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.active) return;
    endDrag(track, e.pointerId);
    if (!drag.moved) return;
    const dx = e.clientX - drag.startX;
    goTo(dx < -60 ? drag.startIndex + 1 : dx > 60 ? drag.startIndex - 1 : drag.startIndex);
    // `moved` stays set until the click that ends this drag has been swallowed.
    setTimeout(() => {
      drag.moved = false;
    }, 0);
  };

  const many = items.length > 1;

  return (
    <div data-reveal="" className={className} style={style}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label={label}
          onKeyDown={(e) => {
            const last = items.length - 1;
            const to = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: last }[e.key];
            if (to === undefined) return;
            e.preventDefault();
            const next = Math.max(0, Math.min(last, to));
            goTo(next, true);
            (e.currentTarget.children[next] as HTMLElement).focus({ preventScroll: true });
          }}
          className="flex min-w-0 gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => {
            const on = i === index;
            return (
              <button
                key={tab(item)}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                aria-controls={`${id}-${i}`}
                onClick={() => goTo(i)}
                className={`press inline-flex shrink-0 items-baseline gap-2.5 rounded-full border px-4 py-3 text-sm md:py-2 ${
                  on
                    ? "border-accent/60 bg-accent-soft text-accent"
                    : "border-line bg-surface text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                <span className={`font-mono text-xs ${on ? "text-accent" : "text-subtle"}`}>{pad(i)}</span>
                {tab(item)}
              </button>
            );
          })}
        </div>

        {many && (
          <div className="flex items-center gap-3.5">
            <span className="font-mono text-xs text-subtle tabular-nums" aria-live="polite">
              <span className="text-fg">{pad(index)}</span> / {pad(items.length - 1)}
            </span>
            <div className="flex gap-2">
              <StepButton dir="prev" disabled={index === 0} onClick={() => goTo(index - 1)} />
              <StepButton dir="next" disabled={index === items.length - 1} onClick={() => goTo(index + 1)} />
            </div>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label={label}
        onScroll={onScroll}
        onScrollEnd={settle}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(e) => {
          if (dragRef.current.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(index + 1, true);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(index - 1, true);
          }
        }}
        className={`flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl border border-line bg-surface [scrollbar-width:none] data-dragging:cursor-grabbing data-dragging:snap-none data-gliding:snap-none data-dragging:select-none [&::-webkit-scrollbar]:hidden ${
          many ? "cursor-grab" : ""
        }`}
      >
        {items.map((item, i) => (
          <div
            key={tab(item)}
            id={`${id}-${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${i}`}
            // Tabbing into the other slide's links brings that slide into view.
            onFocus={() => i !== index && goTo(i, true)}
            className={`w-full shrink-0 snap-start ${slideClassName(item)}`}
          >
            {renderSlide(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}

function StepButton({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  const prev = dir === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={prev ? "Previous project" : "Next project"}
      className="grid size-11 place-items-center md:size-9 rounded-full border border-line-strong bg-surface text-fg press enabled:hover:bg-fg enabled:hover:text-bg disabled:opacity-35"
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

const pad = (i: number) => String(i + 1).padStart(2, "0");
