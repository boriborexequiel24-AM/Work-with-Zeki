# Automations

## Overview
Portfolio demo project by Zeki (Exequiel). It shows prospective clients what automation work looks like in practice. The scope is still being defined and will grow over time.

## Migration
We're building a new portfolio site to replace the current one at https://workwithbori.cloud/.
All of its existing content (bio, experience, 14 projects, certs, pricing, contact) is captured in `docs/current-portfolio-content.md`. Use that file as the source of truth when migrating.

## Goals
- Build polished, working automations that are easy to demo to clients
- Keep everything clean, documented, and presentable, since this is client-facing
- Use real-world use cases that show business value (time saved, fewer errors, connected tools)

## Tech Stack (portfolio site)
- **Next.js 16** (App Router, `src/` dir, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS v4**: configured in `src/app/globals.css`, with no `tailwind.config` file
- Import alias: `@/*` → `src/*`
- Commands: `npm run dev` · `npm run build` · `npm run lint`
- This Next.js version may differ from what you remember. See `AGENTS.md` and check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Tooling
- **n8n**: primary workflow automation platform
- **Integrations available**: Google Sheets, Google Docs, Google Drive, Slack
- **Platform**: Windows 11 (PowerShell / Git Bash)

## Conventions
- Give each workflow or automation its own clearly named folder
- Document every automation: what it does, its trigger, the services it connects, and its setup steps
- Never commit secrets, API keys, or credentials. Use environment variables or n8n credentials.
- Use sample or demo data only, never real client data

## Structure
- `src/app/`: home page (`page.tsx`), case study pages (`work/<slug>/`, one small file each around `CaseStudyPage.tsx`), layout and metadata, and `globals.css` with the design tokens
- `src/components/`: one component per section (Hero, AiApps, Work, Experience, Faq, Contact). Contact is the one closing section (what Zeki is open to, the first-call note with Book a call, and the form). Everywhere, the two ways to get in touch are "Book a call" and "Send a message", plus shared pieces in `ui.tsx` and `Carousel.tsx` (the tabbed, swipeable carousel used by AI apps). Work shows the featured workflows (projects with `featured` in content.ts, each with a `focus` crop of its cover) as large cards, then the rest as a short list. `Tools.tsx`, `FeaturedStrip.tsx`, `Certificates.tsx` and `Hiring.tsx` are no longer on the page (kept for now, unused)
- `src/data/content.ts`: **all site copy lives here.** Edit content in this file, not in the components. The case studies' text is in `src/data/caseStudies.ts`
- Search: titles and descriptions are in `seo` (content.ts), structured data in `src/lib/structuredData.ts`. Structured data only repeats what a visitor can see. Only add a page with something new to say: near-copies for other keywords count as spam to Google

## Design
- Clean and simple with a techy touch. Two themes: **light** ("clean": off-white, white cards, teal-700 accent) and **dark** ("quiet": near-black, soft contrast, teal-300 accent). No gradients or glows. Two quiet background details only: the dot canvas behind the hero and the contact form, and the workflow drawings beside section headings (`FlowLine.tsx`).
- Theme is `data-theme` on `<html>`. The inline script in `layout.tsx` picks the saved choice or the system setting, and `ThemeToggle` switches and saves it.
- Techy touches come from Geist Mono for numbers and small labels, and from real workflow screenshots, not decoration. Section headings stand on their own: no eyebrow labels or section numbers above them. Cards are only for things you can click (projects); other content sits in rows divided by lines.
- Motion explains or introduces, and stays calm: up to 300ms for clicks, about 700ms for things arriving (page load and scroll). Plain CSS, the browser's view transitions (`src/lib/transition.ts`), one small wheel smoother that also glides in-page links (`SmoothScroll.tsx`), a short timed scroll for links and carousel clicks (`src/lib/glide.ts`, keyboard moves jump instead), no library. Only two things loop: the live dots and the workflow drawings (`FlowLine.tsx`). The drawings can be paused and run only on screen. Content people need to read never moves on its own. It all turns off with `prefers-reduced-motion`. Never fade, move or scale the hero's portrait itself: it delays when the page counts as loaded.
- Fonts: Geist (sans) and Geist Mono (labels and meta text)
- Tailwind color tokens (defined per theme in `globals.css`): `bg`, `surface`, `surface-2`, `line`, `line-strong`, `fg`, `muted`, `subtle`, `accent`, `accent-soft`, `on-accent`, `danger`. Use tokens, never hard-coded colors, so both themes work.
- Images live in `public/images/` (projects, certs, profile, logo). Crop out browser bars before adding screenshots: they can leak the n8n server URL and bookmarks.

## Contact form → n8n
- The form POSTs to `src/app/api/contact/route.ts`, which validates the input, runs a honeypot check, and forwards to an n8n webhook.
- Env vars (see `.env.example`): `N8N_CONTACT_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET`, which is sent as the `X-Webhook-Secret` header.
- The workflow export and setup steps are in `n8n/`. Store new n8n workflow exports there as well.
- Live on Zeki's self-hosted n8n. Instance URL and IDs are in `CLAUDE.local.md`, which is gitignored. **This repo is public: never commit the server address, workflow or credential IDs, or secrets.**
- **n8n MCP:** configured in `.mcp.json` and reads `N8N_API_URL` and `N8N_API_KEY` from Windows user env vars. Use it to build and manage workflows directly.
- The API route needs a Node server (e.g. Vercel). It won't work with a pure static export.
- Don't invent metrics. Every number on the site has to be backed by real work.
- `public/`: static assets
- `docs/`: reference material, including the content inventory from the old site, and `docs/cv/` (source of the CV in `public/`). Past client work is under NDA: no client names, quotes or addresses, also in screenshots
- `.claude/`: Claude Code project config

## Notes for Claude
- Prioritize clarity and presentation quality, because clients will see this work
- Ask before making large structural decisions about the project
