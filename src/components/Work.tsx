"use client";

import Image from "next/image";
import { useState, type CSSProperties, type MouseEvent } from "react";
import { projects, sections, type Project } from "@/data/content";
import { imageReady } from "@/lib/transition";
import { ButtonLink, Section, SectionHeader } from "./ui";
import { useViewer } from "./WorkflowViewer";

// A few workflows are shown large; everything else is a short list below them.
const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

// On phones the list shows this many until "Show all". Wider screens show every row.
const FIRST = 6;

type OpenShot = ReturnType<typeof useViewer>["openShot"];

/** Keeps a number on the same line as the word after it ("10 min", "20 to 40"). */
const keep = (text: string) => text.replace(/(\d) /g, "$1 ");

/** Opens a project's first screenshot in the viewer, growing out of `from`. */
function open(openShot: OpenShot, from: HTMLElement, p: Project) {
  const part = p.images.length > 1 ? ", part 1" : "";
  openShot(from, { src: p.images[0], title: p.title + part, alt: `${p.title} workflow in ${p.platform}${part}` });
}

export function Work() {
  const { openShot, viewer } = useViewer();
  const [expanded, setExpanded] = useState(false);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const list = e.currentTarget.closest("[data-more]");
    setExpanded(!expanded);
    // The rows that were on screen are gone, so go back to where the list starts.
    if (expanded) list?.scrollIntoView({ behavior: "instant" });
  }

  return (
    <Section id="work">
      <SectionHeader
        flow="branch"
        title={sections.work.title}
        intro={`${projects.length} ${sections.work.intro}`}
      />

      <ul aria-label={sections.work.featuredLabel} className="mt-14 grid gap-6 md:grid-cols-2">
        {featured.map((p) => (
          <li
            key={p.title}
            data-reveal=""
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <Cover p={p} openShot={openShot} />
            <Details p={p} openShot={openShot} />
          </li>
        ))}
      </ul>

      <div data-more="" className="mt-20 scroll-mt-24">
        <h3 className="mb-3 text-xl font-semibold tracking-tight">{sections.work.moreTitle}</h3>
        <ul data-reveal="" className="grid gap-x-12 lg:grid-cols-2">
          {rest.map((p, n) => (
            <li
              key={p.title}
              className={`flex flex-col gap-2 border-b border-line py-5 sm:flex-row sm:items-start sm:gap-4 ${!expanded && n >= FIRST ? "max-sm:hidden" : ""}`}
            >
              <button
                type="button"
                // The full view grows out of the thumbnail.
                onClick={(e) => open(openShot, e.currentTarget.querySelector<HTMLElement>("[data-thumb]") ?? e.currentTarget, p)}
                onPointerEnter={() => void imageReady(p.images[0], 0)}
                className="group flex min-w-0 flex-1 cursor-zoom-in items-start gap-4 text-left"
              >
                <span
                  data-thumb=""
                  className="relative mt-0.5 aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-md border border-line bg-bg transition-colors group-hover:border-line-strong sm:w-28"
                >
                  <Image
                    src={p.images[0]}
                    alt=""
                    fill
                    draggable={false}
                    sizes="112px"
                    className="object-cover transition-transform duration-300 ease-(--motion-ease) group-hover:scale-[1.03]"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-balance transition-colors group-hover:text-accent">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-sm text-pretty text-muted">
                    <span className="font-medium text-fg">{sections.work.problemLabel}</span> {p.problem}
                  </span>
                  <span className="mt-1 block text-sm text-pretty text-muted">
                    <span className="font-medium text-fg">{sections.work.resultLabel}</span> {p.result}
                  </span>
                  {p.estimate && (
                    <span className="mt-1 block text-sm text-pretty">
                      <span className="font-medium text-accent">{keep(p.estimate.saved)} saved</span>{" "}
                      <span className="text-muted">(est. from {keep(p.estimate.basis)})</span>
                    </span>
                  )}
                  {/* The name is the visible text plus this hint, so a screen reader hears the result too. */}
                  <span className="sr-only">(opens the workflow full size)</span>
                </span>
              </button>
              {/* Under the text on phones, lined up with it (thumbnail plus gap), so the text keeps its width. */}
              <div className="flex shrink-0 items-center gap-4 pl-24 text-xs sm:flex-col sm:items-end sm:gap-2 sm:pt-0.5 sm:pl-0">
                <span className="font-mono text-subtle">{p.platform}</span>
                {p.caseStudy && (
                  <a
                    href={`/work/${p.caseStudy}`}
                    // At least 24px tall to tap, without moving the text.
                    className="-my-1 inline-flex min-h-6 items-center font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {sections.caseStudy.shortLink}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        {rest.length > FIRST && (
          <div className="mt-6 flex justify-center sm:hidden">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={toggle}
              className="press inline-flex min-h-11 items-center rounded-lg border border-line-strong px-5 text-sm font-medium hover:border-fg/40 hover:bg-surface"
            >
              {expanded ? sections.work.showFewer : `${sections.work.showAll[0]} ${rest.length} ${sections.work.showAll[1]}`}
            </button>
          </div>
        )}
      </div>

      {viewer}
    </Section>
  );
}

/** The cover, zoomed in on the part named by `focus`. Opens the full screenshot. */
function Cover({ p, openShot }: { p: Project; openShot: OpenShot }) {
  const f = p.focus ?? { x: 50, y: 0, zoom: 1 };
  const zoom: CSSProperties = { transform: `scale(${f.zoom})`, transformOrigin: `${f.x}% ${f.y}%` };
  return (
    <button
      type="button"
      onClick={(e) => open(openShot, e.currentTarget, p)}
      // A head start, so the picture is usually there by the click.
      onPointerEnter={() => void imageReady(p.images[0], 0)}
      aria-label={`See the ${p.title} workflow full size`}
      className="group relative aspect-[16/9] cursor-zoom-in overflow-hidden border-b border-line bg-bg focus-visible:-outline-offset-2"
    >
      <span className="absolute inset-0" style={zoom}>
        <Image
          src={p.images[0]}
          alt=""
          fill
          draggable={false}
          sizes="(min-width: 1152px) 1100px, (min-width: 768px) 100vw, 200vw"
          className="object-cover transition-transform duration-300 ease-(--motion-ease) group-hover:scale-[1.03]"
        />
      </span>
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-md border border-line-strong bg-surface text-muted transition-colors group-hover:text-accent"
      >
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
          <path
            d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5l-5 5M2.5 13.5l5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

/** What a featured workflow does and gives the business, with one way in. */
function Details({ p, openShot }: { p: Project; openShot: OpenShot }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col p-7 sm:p-8">
      <p className="font-mono text-xs text-subtle">{p.platform}</p>
      <h3 className="mt-3 text-xl font-medium text-balance">{p.title}</h3>
      {/* Phones skip the summary to keep four cards short. The result says what matters. */}
      <p className="mt-3 hidden text-pretty text-muted sm:block">{p.summary}</p>
      <p className="mt-4 text-pretty">
        <span className="font-medium text-accent">{sections.work.problemLabel}</span> {p.problem}
      </p>
      <p className="mt-3 text-pretty">
        <span className="font-medium text-accent">{sections.work.resultLabel}</span> {p.result}
      </p>
      {p.estimate && (
        <p className="mt-3 text-sm text-pretty">
          <span className="font-medium text-accent">{keep(p.estimate.saved)} saved</span>{" "}
          <span className="text-muted">(est. from {keep(p.estimate.basis)})</span>
        </p>
      )}
      <div className="mt-auto pt-7">
        {p.caseStudy ? (
          <ButtonLink href={`/work/${p.caseStudy}`} variant="ghost">
            {sections.caseStudy.link}
          </ButtonLink>
        ) : (
          <button
            type="button"
            onClick={(e) => open(openShot, e.currentTarget, p)}
            className="press inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-5 py-2.5 text-sm font-medium hover:border-fg/40 hover:bg-surface"
          >
            {sections.work.workflowLink}
          </button>
        )}
      </div>
    </div>
  );
}
