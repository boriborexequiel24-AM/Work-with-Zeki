import Image from "next/image";
import { codeProjects, profile, projects, sections, stats } from "@/data/content";
import { Arrow, ButtonLink, Container, delay } from "./ui";

// The headline arrives word by word. It is still plain text to a screen reader.
function Words({ text, from }: { text: string; from: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="word" style={delay(60 + (from + i) * 40)}>
        {word}
      </span>
    </span>
  ));
}

const count = (text: string) => text.split(" ").length;

// The large portrait is for wide screens only. Phones and tablets get the small row in
// `Byline` instead, so the photo doesn't take a whole screen after the headline. The
// tiny `sizes` below 1024px keeps phones from preloading a picture they never show.
function Portrait() {
  return (
    <figure className="portrait ml-auto hidden w-full max-w-sm lg:block">
      <Image
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={880}
        height={1206}
        priority
        quality={90}
        sizes="(min-width: 1024px) 384px, 16px"
        className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
      />
      <figcaption className="mt-4 text-sm">
        <span className="block font-medium">{profile.name}</span>
        <span className="block text-muted">{profile.role}</span>
        <span className="mt-2 flex items-center gap-2 text-muted">
          <span className="animate-blink size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {profile.availability}
        </span>
      </figcaption>
    </figure>
  );
}

/** Who this is, above the headline on phones and tablets: a small photo, name and availability. */
function Byline() {
  return (
    <div className="mb-8 flex items-center gap-3 lg:hidden">
      <Image
        src={profile.photo}
        alt=""
        width={96}
        height={96}
        loading="eager"
        quality={90}
        sizes="48px"
        className="size-12 shrink-0 rounded-full object-cover object-top"
      />
      <p className="min-w-0 text-sm">
        <span className="block font-medium">{profile.name}</span>
        <span className="flex items-center gap-2 text-muted">
          <span className="animate-blink size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {profile.availability}
        </span>
      </p>
    </div>
  );
}

// Counted from the data, so the hero always agrees with the sections below it.
const figures = [
  { value: String(codeProjects.filter((p) => p.liveUrl).length), label: stats.liveApps },
  { value: String(projects.length), label: stats.workflows },
  ...stats.results,
];

export function Hero() {
  const { before, accent, after, proof } = sections.hero;

  return (
    <section id="top" className="dots">
      <Container className="grid items-center gap-14 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.4fr_1fr] lg:pb-28">
        {/* min-w-0: a long word at large text sizes wraps instead of widening the page. */}
        <div className="min-w-0">
          <Byline />
          {/* A touch smaller beside the portrait on wide screens, so the line sets in three lines, not four. */}
          <h1 className="text-4xl font-semibold tracking-tight text-balance break-words sm:text-6xl xl:text-[3.25rem] xl:leading-none">
            <Words text={before} from={0} />{" "}
            <span className="text-accent">
              <Words text={accent} from={count(before)} />
            </span>{" "}
            <Words text={after} from={count(before) + count(accent)} />
          </h1>
          <p style={delay(340)} className="enter mt-6 max-w-xl text-lg text-pretty text-muted">
            {profile.tagline} {proof}
          </p>
          <div style={delay(440)} className="enter mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#ai-apps">
              {sections.hero.demoLink} <Arrow />
            </ButtonLink>
            <ButtonLink href="#work" variant="ghost">
              {sections.hero.workLink}
            </ButtonLink>
            <ButtonLink href={profile.cv} variant="ghost" external>
              {sections.hero.cvLink}
            </ButtonLink>
          </div>

          <dl style={delay(520)} className="enter mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {figures.map((s, i) => (
              <div key={s.label} style={delay(560 + i * 50)} className="enter flex flex-col-reverse justify-end">
                {/* Narrow enough that every label takes two lines. */}
                <dt className="mt-1 max-w-28 font-mono text-balance text-xs tracking-wide text-subtle uppercase">{s.label}</dt>
                <dd className="text-2xl font-semibold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Portrait />
      </Container>
    </section>
  );
}
