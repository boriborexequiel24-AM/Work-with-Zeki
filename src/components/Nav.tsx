import Image from "next/image";
import { profile, sections } from "@/data/content";
import { BookCall } from "./BookCall";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { Container } from "./ui";

const navButton =
  "inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm whitespace-nowrap md:min-h-0 font-medium text-on-accent press hover:opacity-90";

/** `base` goes before the section links: "/" on any page but the home page. */
export function Nav({ base = "" }: { base?: string }) {
  return (
    <div className="site-nav enter-down sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href={`${base}#top`} className="flex min-h-11 min-w-11 items-center gap-2.5 font-mono text-sm transition-colors hover:text-accent">
          <Image src={profile.logo} alt="" width={28} height={28} className="size-7 rounded-md object-cover" />
          <span className="hidden sm:inline">
            zeki<span className="text-subtle">.automations</span>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <NavLinks base={base} />
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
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
