"use client";

import { useState, type FormEvent } from "react";
import { engagement, profile, sections } from "@/data/content";
import { BookCall } from "./BookCall";
import { Arrow, Section, SectionHeader } from "./ui";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

// Show the address itself rather than a label.
const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

const filled =
  "press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-on-accent hover:opacity-90";
const outlined =
  "press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line-strong px-5 py-2.5 text-sm font-medium text-fg hover:border-fg/40 hover:bg-surface";

// The page's one closing section. What I'm open to, what a first call is like and the
// booking button on the left, the form on the right. Booking is the one filled button;
// without a booking page the form's button takes that role.
// Posts to /api/contact, which forwards to an n8n webhook (see src/app/api/contact/route.ts).
export function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      // An error page from the host isn't JSON. Only our own API's text is shown to visitors.
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setStatus({ state: "error", message: data?.error ?? "Couldn't send right now." });
        return;
      }
      form.reset();
      setStatus({ state: "sent" });
    } catch {
      setStatus({ state: "error", message: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  const sending = status.state === "sending";
  const copy = sections.contact;

  // 16px text on phones: iOS zooms the page in on anything smaller.
  const field =
    "w-full rounded-lg border border-line-strong bg-bg px-4 py-3 text-base sm:text-sm placeholder:text-subtle focus:border-accent/60";
  const label = "mb-1.5 block text-sm font-medium";
  const direct = "inline-block max-w-full py-1 break-words underline-offset-4 hover:text-accent hover:underline";

  return (
    <>
      {/* The old Hiring section's anchor. Keeps links to #hiring landing here. */}
      <span id="hiring" aria-hidden="true" className="block scroll-mt-20" />
      <Section id="contact" className="dots dots-up border-t border-line">
        <SectionHeader flow="merge" title={copy.title} intro={copy.intro} />

        <ul data-reveal="" className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3 sm:gap-10">
          {engagement.openTo.map((o) => (
            <li key={o.name}>
              <h3 className="font-medium text-balance">{o.name}</h3>
              <p className="mt-2 text-sm text-pretty text-muted">{o.blurb}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="" className="min-w-0">
            <h3 className="text-xl font-semibold tracking-tight text-balance break-words">{engagement.intro.title}</h3>
            <p className="mt-3 text-pretty text-muted">{engagement.intro.body}</p>
            <div className="mt-7">
              <BookCall className={filled} />
            </div>

            <dl className="mt-10 grid gap-5 border-t border-line pt-7 sm:grid-cols-2">
              {engagement.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-sm text-subtle">{f.label}</dt>
                  <dd className="mt-1 text-sm text-pretty">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 border-t border-line pt-7 text-sm">
              <p className="text-subtle">{copy.directLabel}</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <a href={`mailto:${profile.email}`} className={direct}>
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={direct}>
                    {short(profile.linkedin)}
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className={direct}>
                    {short(profile.github)}
                  </a>
                </li>
                <li>
                  <a href={profile.cv} target="_blank" rel="noopener noreferrer" className={direct}>
                    {copy.cvLink} (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <form onSubmit={onSubmit} data-reveal="" aria-labelledby="message-title" className="space-y-5">
            <h3 id="message-title" className="text-xl font-semibold tracking-tight">
              {copy.messageLink}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={label}>Name</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className={label}>Email</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
            </div>
            <label className="block">
              <span className={label}>{copy.messageLabel}</span>
              <textarea name="message" required rows={6} className={`${field} resize-none`} placeholder={copy.messagePlaceholder} />
            </label>
            {/* Honeypot: hidden from people, filled by bots. The name must mean nothing to
                autofill, or a real visitor's browser fills it in and their message is dropped. */}
            <input
              name="hp_check"
              tabIndex={-1}
              autoComplete="off"
              data-1p-ignore
              data-lpignore="true"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={sending}
              className={`${profile.booking ? outlined : filled} w-full disabled:cursor-wait disabled:opacity-60`}
            >
              {sending ? "Sending…" : <>Send message <Arrow /></>}
            </button>
            <p role="status" aria-live="polite" className="min-h-4 text-sm">
              {status.state === "sent" && (
                <span className="text-accent">
                  <svg
                    className="mr-1.5 inline-block align-[-2px]"
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      className="draw-check"
                      pathLength={1}
                      d="M3 8.5l3.5 3.5L13 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {copy.sent}
                </span>
              )}
              {status.state === "error" && (
                <span className="text-danger">
                  {status.message} You can also email me at{" "}
                  <a href={`mailto:${profile.email}`} className="underline">
                    {profile.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </div>
      </Section>
    </>
  );
}
