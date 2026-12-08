"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { sections, type CodeProject } from "@/data/content";
import { Carousel } from "./Carousel";
import { ButtonLink, DemoLink, Tag } from "./ui";

/**
 * One project per slide, with a tab for each project above the card. The swiping, tabs
 * and arrows live in Carousel. Inside a slide the screenshots change by thumbnail, not by
 * swipe, so the two never compete for the same gesture.
 */
export function ProjectCarousel({ projects }: { projects: CodeProject[] }) {
  return (
    <Carousel
      items={projects}
      id="project"
      label="Projects built with Claude Code"
      tab={(p) => p.title}
      className="enter"
      style={{ "--d": "800ms" } as CSSProperties}
      slideClassName={(p) => `grid ${p.shots.length ? "lg:grid-cols-2 min-[72rem]:grid-cols-[1.25fr_1fr]" : ""}`}
      renderSlide={(p) => (
        <>
          <Screens shots={p.shots} label={p.title} />

          <div className="flex min-w-0 flex-col p-6 sm:p-8">
            <p className="font-mono text-xs text-accent">{p.tagline}</p>
            <h3 className="mt-4 text-2xl font-medium tracking-tight text-balance">{p.title}</h3>
            <p className="mt-3 text-sm text-pretty text-muted">{p.summary}</p>
            <p className="mt-3 text-sm text-pretty">
              <span className="font-medium text-accent">{sections.work.problemLabel}</span> {p.problem}
            </p>
            {p.estimate && (
              <p className="mt-2 text-sm text-pretty">
                <span className="font-medium text-accent">{p.estimate.saved} saved</span>{" "}
                <span className="text-muted">(est. from {p.estimate.basis})</span>
              </p>
            )}

            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
              {p.facts.map((f) => (
                <li key={f.label}>
                  <p className="text-lg font-semibold tracking-tight text-accent tabular-nums sm:text-xl">
                    {f.value}
                  </p>
                  <p className="mt-1 font-mono text-xs text-pretty text-muted">{f.label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>

            {/* Side by side from sm up, sharing the width of the row. */}
            <div className="mt-auto flex flex-col gap-2 pt-7 sm:flex-row sm:*:grow sm:*:px-3 sm:*:whitespace-nowrap">
              {p.liveUrl && <DemoLink href={p.liveUrl}>{sections.aiApps.demoLink}</DemoLink>}
              {p.caseStudy && (
                <ButtonLink href={`/work/${p.caseStudy}`} variant="ghost">
                  {sections.caseStudy.shortLink}
                </ButtonLink>
              )}
              {p.repoUrl && (
                <ButtonLink href={p.repoUrl} variant="ghost" external>
                  {sections.aiApps.codeLink}
                </ButtonLink>
              )}
            </div>
          </div>
        </>
      )}
    />
  );
}

/** The left half of a slide: one large screenshot and a row of thumbnails to switch it. */
function Screens({ shots, label }: { shots: CodeProject["shots"]; label: string }) {
  const [active, setActive] = useState(0);
  // The picture on show and the one before it, which stays underneath while it fades in.
  const [layers, setLayers] = useState([{ id: 0, index: 0 }]);
  // `shots[active]` is typed as defined, so nothing else catches a project added with
  // no screenshots yet. Drop the panel instead of throwing and taking the page down.
  const shot = shots[active] ?? shots[0];
  if (!shot) return null;

  const pick = (i: number) => {
    if (i === active) return;
    setActive(i);
    setLayers((l) => [...l.slice(-1), { id: l[l.length - 1].id + 1, index: i }]);
  };

  return (
    <div className="flex min-w-0 flex-col gap-3 border-b border-line bg-bg p-4 sm:p-6 lg:border-r lg:border-b-0">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-line ${
          shot.fit === "contain" ? "bg-canvas" : "bg-bg"
        }`}
      >
        {layers.map((layer, i) => {
          const picture = shots[layer.index] ?? shot;
          return (
            <Layer key={layer.id} shot={picture} fade={layer.id > 0} current={i === layers.length - 1} />
          );
        })}
      </div>

      <p className="min-h-8 font-mono text-xs text-pretty text-subtle" aria-live="polite">
        {shot.caption}
      </p>

      {shots.length > 1 && (
        // On a tablet every thumbnail fits on one row, however many there are. Beside the
        // text they take two rows and share the height that is left, and the first one is wide
        // when the count is odd, so there is no hole.
        <div
          className="grid grid-cols-5 gap-1.5 sm:grid-cols-(--thumb-cols) lg:max-h-64 lg:flex-1 lg:auto-rows-fr lg:grid-cols-(--thumb-cols-lg)"
          style={
            {
              "--thumb-cols": `repeat(${shots.length}, minmax(0, 1fr))`,
              "--thumb-cols-lg": `repeat(${Math.ceil(shots.length / 2)}, minmax(0, 1fr))`,
            } as CSSProperties
          }
        >
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === active}
              aria-label={`${label}: ${s.caption}`}
              className={`press relative aspect-[16/10] overflow-hidden rounded-md lg:aspect-auto lg:min-h-14 ${i === 0 && shots.length % 2 ? "lg:col-span-2" : ""} border ${
                s.fit === "contain" ? "bg-canvas" : "bg-bg"
              } ${
                i === active
                  ? "border-accent opacity-100"
                  : "border-line opacity-65 hover:opacity-100"
              }`}
            >
              <Image
                src={s.src}
                alt=""
                fill
                draggable={false}
                // Beside the text a thumbnail shows a zoomed-in part, so it needs a larger file.
                sizes={s.fit === "contain" ? "(min-width: 1024px) 640px, 96px" : "(min-width: 1024px) 370px, 96px"}
                className={
                  s.fit === "contain" ? "object-contain lg:object-cover lg:object-left-top" : "object-cover object-left-top"
                }
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** One screenshot. It stays invisible until its picture has loaded, then fades in. */
function Layer({
  shot,
  fade,
  current,
}: {
  shot: CodeProject["shots"][number];
  fade: boolean;
  current: boolean;
}) {
  const [ready, setReady] = useState(!fade);
  const contain = shot.fit === "contain";

  return (
    <div
      aria-hidden={!current}
      className={`absolute inset-0 ${contain ? "bg-canvas" : "bg-bg"} ${
        !ready ? "opacity-0" : fade ? "animate-fade-in" : ""
      }`}
    >
      <Image
        src={shot.src}
        alt={current ? shot.caption : ""}
        fill
        draggable={false}
        onLoad={() => setReady(true)}
        sizes="(min-width: 1152px) 640px, (min-width: 1024px) 60vw, 100vw"
        className={contain ? "object-contain object-center" : "object-cover object-left-top"}
      />
    </div>
  );
}
