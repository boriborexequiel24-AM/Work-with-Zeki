"use client";

import Image from "next/image";
import { useState, type CSSProperties, type MouseEvent } from "react";
import { projects, sections, type Platform, type Project } from "@/data/content";
import { imageReady, now, withTransition } from "@/lib/transition";
import { Carousel } from "./Carousel";
import { ButtonLink, DemoLink, Section, SectionHeader, Tag } from "./ui";
import { useViewer } from "./WorkflowViewer";

const filters: ("All" | Platform)[] = [
  "All",
  "n8n",
  "Make",
  "Zapier",
  "GoHighLevel",
];

// How many show before "Show all". The rest is in the page, just hidden.
const FIRST = 6;

// Each card keeps one name across filter changes, so the browser can move it.
const cardName = (title: string) => `work-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

// The featured workflows are a carousel at the top; everything else is the grid below it.
const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

type OpenShot = ReturnType<typeof useViewer>["openShot"];

export function Work() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [expanded, setExpanded] = useState(false);
  const { openShot, viewer } = useViewer();
  const visible = active === "All" ? rest : rest.filter((p) => p.platform === active);

  function pick(filter: (typeof filters)[number]) {
    withTransition("filter", () =>
      now(() => {
        setActive(filter);
        setExpanded(false);
      }),
    );
  }

  function toggleAll(e: MouseEvent<HTMLButtonElement>) {
    const list = e.currentTarget.closest("[data-more]");
    const closing = expanded;
    withTransition("filter", () => {
      now(() => setExpanded(!closing));
      // The cards that were on screen are gone, so go back to where the list starts.
      if (closing) list?.scrollIntoView({ behavior: "instant" });
    });
  }

  return (
    <Section id="work">
      <SectionHeader
        index="03"
        flow="branch"
        eyebrow={sections.work.eyebrow}
        title={sections.work.title}
        intro={`${projects.length} ${sections.work.intro}`}
      />

      <Carousel
        items={featured}
        id="workflow"
        label={sections.work.featuredLabel}
        tab={(p) => p.featured?.tab ?? p.title}
        wrapTabs
        slideClassName={() => "flex flex-col lg:flex-row"}
        renderSlide={(p) => (
          <>
            <div className="relative aspect-[16/9] shrink-0 border-b border-line bg-canvas lg:aspect-auto lg:w-7/12 lg:border-r lg:border-b-0">
              <Shot p={p} src={p.images[0]} openShot={openShot} big />
            </div>
            <Details p={p} big />
          </>
        )}
      />

      <div data-more="" className="scroll-mt-24">
        <h3 className="mt-16 mb-5 font-mono text-xs tracking-wider text-subtle uppercase">
          {sections.work.moreTitle}
        </h3>

        <div role="group" aria-label="Filter by platform" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = f === "All" ? rest.length : rest.filter((p) => p.platform === f).length;
            if (!count) return null;
            const on = f === active;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => pick(f)}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors md:min-h-0 ${
                  on
                    ? "border-accent/60 bg-accent/10 text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {f} <span className="text-subtle">{count}</span>
              </button>
            );
          })}
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, n) => (
            <li
              key={p.title}
              data-reveal=""
              hidden={!expanded && n >= FIRST}
              style={{ "--card-name": cardName(p.title) } as CSSProperties}
              className="work-card lift group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
            >
              {/* A workflow in two parts shows both, side by side. */}
              <div className="flex aspect-[16/9] gap-px overflow-hidden border-b border-line bg-line">
                {p.images.map((src) => (
                  <Shot key={src} p={p} src={src} openShot={openShot} />
                ))}
              </div>
              <Details p={p} />
            </li>
          ))}
        </ul>

        {visible.length > FIRST && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={toggleAll}
              className="press inline-flex min-h-11 items-center rounded-lg border border-line-strong px-5 text-sm font-medium hover:border-fg/40 hover:bg-surface"
            >
              {expanded
                ? sections.work.showFewer
                : `${sections.work.showAll[0]} ${visible.length} ${sections.work.showAll[1]}`}
            </button>
          </div>
        )}
      </div>

      {viewer}
    </Section>
  );
}

/** A screenshot that opens at full size. In the carousel it is shown whole, on the n8n canvas. */
function Shot({ p, src, openShot, big }: { p: Project; src: string; openShot: OpenShot; big?: boolean }) {
  const i = p.images.indexOf(src);
  const part = p.images.length > 1 ? `, part ${i + 1}` : "";
  const alt = `${p.title} workflow in ${p.platform}${part}`;
  return (
    <button
      type="button"
      onClick={(e) => openShot(e.currentTarget, { src, title: p.title + part, alt })}
      // A head start, so the picture is usually there by the click.
      onPointerEnter={() => void imageReady(src, 0)}
      aria-label={`See the ${alt} at full size`}
      className={`group/shot relative flex-1 cursor-zoom-in overflow-hidden focus-visible:-outline-offset-2 ${
        big ? "block size-full bg-canvas" : "bg-bg"
      }`}
    >
      <Image
        src={src}
        alt=""
        fill
        draggable={false}
        sizes={
          big
            ? "(min-width: 1152px) 640px, (min-width: 1024px) 58vw, 100vw"
            : "(min-width: 1152px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        }
        className={`object-cover object-top transition-transform duration-500 ${
          big ? "lg:object-contain lg:object-center" : "group-hover:scale-[1.03]"
        }`}
      />
      <span
        aria-hidden="true"
        className="absolute right-2.5 bottom-2.5 grid size-7 place-items-center rounded-md border border-line-strong bg-surface text-muted transition-colors group-hover/shot:text-accent"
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

/** What a workflow does and gives the business. Larger, with the problem first, in the carousel. */
function Details({ p, big }: { p: Project; big?: boolean }) {
  const problem = big ? p.featured?.problem : undefined;
  return (
    <div className={`flex min-w-0 flex-1 flex-col p-6 ${big ? "lg:p-8" : ""}`}>
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-accent">{p.category}</span>
        <span className="text-subtle">{p.platform}</span>
      </div>
      <h3 className={`mt-5 font-medium text-balance ${big ? "text-xl" : "text-lg"}`}>{p.title}</h3>
      {problem && (
        <p className="mt-3 text-sm text-pretty text-muted">
          <span className="font-medium text-fg">{sections.work.problemLabel}</span> {problem}
        </p>
      )}
      <p className={`text-sm text-pretty text-muted ${big ? "mt-3" : "mt-2"}`}>
        {problem && <span className="font-medium text-fg">{sections.work.solutionLabel} </span>}
        {p.summary}
      </p>
      <p className="mt-3 text-sm text-pretty">
        <span className="font-medium text-accent">{sections.work.resultLabel}</span> {p.result}
      </p>
      {p.estimate && (
        <p className="mt-4 rounded-lg bg-accent-soft px-3 py-2 font-mono text-xs text-muted">
          <span className="font-medium text-accent">{p.estimate.saved} saved</span>{" "}
          <span className="text-subtle">(est. from {p.estimate.basis})</span>
        </p>
      )}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {p.tools.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      {(p.liveUrl || p.caseStudy) && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {p.liveUrl && <DemoLink href={p.liveUrl}>{sections.work.demoLink}</DemoLink>}
          {p.caseStudy && (
            <ButtonLink href={`/work/${p.caseStudy}`} variant="ghost">
              {sections.caseStudy.link}
            </ButtonLink>
          )}
        </div>
      )}
    </div>
  );
}
