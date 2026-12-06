import Image from "next/image";
import { profile, sections } from "@/data/content";
import { BookCall } from "./BookCall";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { Container } from "./ui";

const navButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm whitespace-nowrap md:min-h-0 font-medium text-on-accent press hover:opacity-90";

/** `base` goes before the section links: "/" on any page but the home page. */
export function Nav({ base = "" }: { base?: string }) {
  return (
    <div className="site-nav enter-down sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      {/* A container, so the bar can make room when large text leaves too little: the booking
          button drops its words, then the theme switch moves into the menu (MobileMenu.tsx). */}
      <Container className="@container flex h-16 items-center justify-between gap-4">
        <a href={`${base}#top`} className="flex min-h-11 min-w-11 items-center gap-2.5 font-mono text-sm transition-colors hover:text-accent">
          <Image src={profile.logo} alt="" width={28} height={28} className="size-7 rounded-md object-cover" />
          {/* Hidden on phones but still read out, so the link always has a name. */}
          <span className="sr-only sm:not-sr-only">
            zeki<span className="text-subtle">.automations</span>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <NavLinks base={base} />
        </nav>
        <div className="flex items-center gap-2">
          <div className="@max-[12.5rem]:hidden">
            <ThemeToggle />
          </div>
          {/* Opens the calendar on any page. With no booking page set, it leads to the form. */}
          {profile.booking ? (
            <BookCall compact className={navButton} />
          ) : (
            <a href={`${base}#contact`} className={navButton}>
              {sections.contact.messageLink}
            </a>
          )}
          <MobileMenu base={base} />
        </div>
      </Container>
    </div>
  );
}
