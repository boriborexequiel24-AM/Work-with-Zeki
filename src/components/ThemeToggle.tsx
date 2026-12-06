"use client";

import { barColor } from "@/lib/theme";
import { withTransition } from "@/lib/transition";

// Switches between light and dark and remembers the choice.
// Which icon shows is handled in CSS (globals.css), so server and client HTML always match.
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    withTransition("theme", () => {
      root.dataset.theme = next;
      // The phone's browser bar follows the page background (see the script in layout.tsx).
      const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (bar) bar.content = barColor[next];
    });
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked (private mode): the switch still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="grid size-11 place-items-center md:size-9 rounded-lg border border-line text-muted press hover:border-line-strong hover:text-fg"
    >
      {/* moon: shown in light mode */}
      <svg className="theme-icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {/* sun: shown in dark mode */}
      <svg className="theme-icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
