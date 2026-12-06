// A short, eased scroll we can time ourselves. The browser's own smooth scroll takes a
// second or more over a long page and can't be tuned.

/** Ease-in-out: close to cubic-bezier(0.77, 0, 0.175, 1), for movement on screen. */
const easeInOut = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/**
 * Moves a scroll position from where it is to `to` in `ms`. `read` and `write` get and set
 * the position (the page's scrollY, or a track's scrollLeft). Returns a function that stops
 * it where it is. `done` runs only if it finished.
 */
export function glide(read: () => number, write: (v: number) => void, to: number, ms: number, done?: () => void) {
  const from = read();
  const start = performance.now();
  let frame = 0;

  const step = (now: number) => {
    const t = Math.min((now - start) / ms, 1);
    write(from + (to - from) * easeInOut(t));
    if (t < 1) frame = requestAnimationFrame(step);
    else done?.();
  };
  frame = requestAnimationFrame(step);

  return () => cancelAnimationFrame(frame);
}
