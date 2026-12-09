// Single source of truth for all site copy.
// Migrated from https://workwithbori.cloud/ (see docs/current-portfolio-content.md).

export const profile = {
  name: "Exequiel DC. Boribor",
  shortName: "Zeki Boribor",
  role: "Workflow & AI Automation Specialist",
  tagline:
    "I'm Zeki. I build workflows, AI agents and small apps that take repetitive work off your team, with a person signing off wherever a mistake would cost you.",
  email: "workwithzeki24@gmail.com",
  // The public booking page of that account's Google Calendar (Share, then "Website embed").
  // Empty hides every "Book a call" button.
  booking:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1P_VAC_LpPFM_031DjEKtpgqMgQSiwNc1RiPTJOoouPXbbo8A8tKKAwC6yuerl1TwHcY2Izfgk?gv=true" as string,
  linkedin: "https://www.linkedin.com/in/exequiel-boribor-98a832189",
  github: "https://github.com/boriborexequiel24-AM",
  country: "Philippines",
  availability: "Open to roles and contract work",
  photo: "/images/profile.png",
  logo: "/images/logo.png",
  site: "https://workwithzeki.vercel.app",
  // Made from docs/cv/cv.html.
  cv: "/Exequiel-Boribor-CV.pdf",
};

// What search engines and link previews show. Other text for them comes from `profile`.
export const seo = {
  // Google cuts a title at about 60 characters and a description at about 155.
  title: 'Exequiel "Zeki" Boribor | n8n & AI Automation Specialist',
  description:
    "AI automation specialist in the Philippines, working remotely. I build n8n, Make and Zapier workflows, AI agents and custom apps. Live demos to try.",
  otherNames: ["Zeki", "Zeki Boribor", "Exequiel Boribor"],
  topics: ["Workflow automation", "AI automation", "AI agents", "CRM automation", "AI document processing"],
  // The tools named in the FAQ's "Which tools do you work with?" answer. Search engines
  // may only be told what a visitor can see, so keep the two in step.
  tools: ["n8n", "Make", "Zapier", "GoHighLevel", "OpenAI", "Claude", "Gemini", "Next.js", "Supabase"],
  // The codes from Google Search Console and Bing Webmaster Tools ("HTML tag" method).
  // They are public. Empty leaves the tag out.
  googleVerification: "ygvbe1cqnEkV2PBohRwz9Cu-qxnUPusaOBEQJrRhZVU" as string,
  bingVerification: "" as string,
};

// Each section's heading, in page order.
export const sections = {
  hero: {
    before: "I build automations that",
    accent: "check their work",
    after: "before anything goes out.",
    // Follows the tagline in the hero. Kept apart because the tagline is also the
    // search engines' description of me, where "below" would make no sense.
    proof: "The demos below are live, with test results to show they work.",
    demoLink: "Try a live demo",
    workLink: "See workflows",
    cvLink: "View my CV",
  },
  aiApps: {
    title: "AI apps and agents, shipped as working software.",
    intro:
      "These are applications, not platform workflows. I design and write them with Claude Code, the source is public, and the demos are live for anyone to try.",
    demoLink: "Try the live demo",
    codeLink: "Read the code",
  },
  tools: {
    title: "The tools I wire together.",
    intro: "Platform-agnostic: I pick the right tool for the job, then connect it to everything else.",
    workLink: "See workflows",
    experienceLink: "See experience",
  },
  work: {
    // Some covers show a workflow that is switched off, so don't say they all run in production.
    title: "Automations I've designed and built.",
    // The number of projects goes in front.
    intro: "workflows. Here's what each one does and what it gives the business. Click one to see it full size.",
    problemLabel: "Problem:",
    resultLabel: "Result:",
    // For a featured workflow with no case study: opens its screenshot.
    workflowLink: "See the workflow",
    // Phones only: the list of more workflows starts short. The number goes in between.
    showAll: ["Show all", "workflows"],
    showFewer: "Show fewer",
    featuredLabel: "Featured workflows",
    moreTitle: "More workflows",
  },
  experience: { title: "Where I've done the work." },
  // One line under Experience. It has to match `certifications`, which search engines get.
  certified: "Certified in AI automation with n8n, Make and Zapier (Technical Virtual Assistants PH, 2025).",
  // Only Hiring.tsx reads these, and it's off the page: the close is all in Contact now.
  hiring: {
    title: "Let's start with a conversation.",
    intro:
      "I'm open to a role on a team and to contract work. The fastest way to find out if I'm a fit is twenty minutes talking about the actual process.",
    cvLink: "View my CV",
    messageLink: "Send a message",
  },
  booking: {
    label: "Book a call",
    title: "Book a call",
    newTab: "Open in a new tab",
    contactLabel: "Calendar",
  },
  faq: { title: "Quick answers before you write." },
  caseStudy: {
    link: "Read the case study",
    shortLink: "Case study",
    home: "Home",
    back: "All work",
    breadcrumb: "Breadcrumb",
    by: "By",
    stack: "Built with",
    ctaTitle: "Have a process like this one?",
    ctaBody: "Walk me through it on a short call, and I'll tell you how I'd approach it and whether I'm the right person for it.",
    more: "More case studies",
  },
  // The page's one closing section: what I'm open to, a first call, then the form.
  contact: {
    title: "Tell me about the role, or the process.",
    intro:
      "I'm open to a role on a team and to contract work. Book twenty minutes, or send a message and I'll reply within one business day.",
    // The second of the two ways to get in touch, everywhere. "Book a call" is the first.
    messageLink: "Send a message",
    directLabel: "Or reach me directly",
    cvLink: "CV",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "What can I help with?",
    messagePlaceholder: "A role you're hiring for, or a process that takes too much of your week.",
    send: "Send message",
    sending: "Sending…",
    sent: "Thanks, your message is in. I'll get back to you within one business day.",
    // Shown when the message didn't go through, followed by the email fallback.
    sendFailed: "Couldn't send right now.",
    offline: "Couldn't reach the server. Check your connection and try again.",
    emailFallback: "You can also email me at",
  },
};

// The hero's numbers. Every one must be backed by the site's own data: the two
// counts are worked out in Hero.tsx, and the test results come from the AI apps'
// facts below (the invoice and lead follow-up evals).
export const stats = {
  liveApps: "live apps to try",
  workflows: "workflows built",
  results: [
    { value: "13 / 13", label: "test invoices read perfectly" },
    { value: "35 / 35", label: "agent test cases right" },
  ],
};

// Published industry research, not results from my own clients.
// Not rendered right now: the "Why automate?" band was replaced by the AI apps
// section. Kept because every entry is sourced and hard to reassemble.
// Every entry must link to its source. Don't add a stat without one.
export const industryStats = [
  {
    value: "28%",
    label: "of the workweek goes to reading and answering email.",
    source: "McKinsey Global Institute, 2012",
    url: "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-social-economy",
  },
  {
    value: "7×",
    label: "more likely to reach a decision-maker when a lead gets a reply within an hour.",
    source: "Harvard Business Review, 2011",
    url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
  },
  {
    value: "5.5 hrs",
    label: "a week the average sales rep spends typing data into their CRM.",
    source: "Introhive survey, via HubSpot",
    url: "https://blog.hubspot.com/sales/why-your-sales-reps-hate-crm-software",
  },
  {
    value: "4.9 hrs",
    label: "a week workers believe they'd save with better processes.",
    source: "Asana Anatomy of Work, 2023",
    url: "https://investors.asana.com/news-releases/news-release-details/asana-anatomy-work-global-index-2023-smart-collaboration-and",
  },
];

export const toolGroups = [
  { label: "Automation", tools: ["n8n", "Make", "Zapier", "Webhooks", "REST APIs"] },
  {
    label: "AI & Models",
    tools: ["OpenAI", "Anthropic Claude", "Google Gemini", "DeepSeek", "Perplexity", "OpenRouter"],
  },
  { label: "Media & Voice", tools: ["ElevenLabs", "Vapi", "Kie.ai", "Nano Banana", "Veo", "Cloudinary"] },
  {
    label: "CRM & Ops",
    tools: ["GoHighLevel", "JobNimbus", "ClickUp", "Asana", "Airtable", "Notion", "Supabase"],
  },
  {
    label: "Communication",
    tools: ["Gmail", "Slack", "Twilio", "WhatsApp", "Telegram", "Discord", "Facebook", "LinkedIn"],
  },
  { label: "Data & Finance", tools: ["Google Sheets", "Google Drive", "Xero", "Stripe", "PayPal"] },
  {
    label: "Code & Deploy",
    tools: ["Claude Code", "Next.js", "TypeScript", "Tailwind CSS", "Python", "Vercel", "GitHub"],
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  outcomes?: string[];
  projects?: string[];
  tools: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Automation Specialist / Executive Assistant",
    org: "Insurance & Public Adjusting Operations",
    period: "Jan 2026 to Oct 2026",
    location: "Freelance · US-based client",
    summary:
      "Designed and deployed AI-assisted operational systems for insurance and public adjusting workflows using n8n, CRM integrations, and large language models. Also worked as admin support for the team.",
    highlights: [
      "Carrier email intake and classification",
      "Lead processing and CRM synchronization",
      "AI-assisted claim documentation workflows",
      "Deadline and compliance tracking systems",
      "Automated task creation and team notifications",
      "Google Drive and spreadsheet-based operational pipelines",
    ],
    projects: [
      "Lead Automated Processing + Inbound Carrier Email Automation",
      "Suit Limitation + Appraisal Compliance Tracker",
      "Carrier Follow-Up Reminder System",
      "Automated Google Drive Claim Folder System",
      "AI-Assisted Auto-Supplement Engine",
    ],
    tools: ["n8n", "JobNimbus", "OpenAI API", "Anthropic API", "Gmail", "Google Sheets"],
  },
  {
    role: "Workflow & AI Automation Specialist",
    org: "AI UGC Content Automation System",
    period: "Project-based",
    location: "Contract · Netherlands-based client",
    summary:
      "Started with simple spreadsheet-driven automations and evolved them into a fully managed AI content system. It now produces UGC-style assets at scale, from brief to final delivery, without manual intervention.",
    highlights: [
      "End-to-end content production system replacing fragmented manual workflows",
      "AI text, image, voice, and video generation in one pipeline with built-in quality controls",
      "Approval-based review steps so stakeholders sign off before anything goes live",
      "High-volume output that scaled without adding headcount",
    ],
    outcomes: ["Reduced manual effort", "Faster turnaround", "Higher reliability", "Scalable output"],
    tools: ["n8n", "OpenAI", "Kie.ai", "Nano Banana Pro", "ElevenLabs", "Veo", "Cloudinary", "Google Drive"],
  },
];

export type Platform = "n8n" | "Make" | "Zapier" | "GoHighLevel";

/**
 * Systems built with Claude Code: applications I design and write, not platform
 * workflows. They have public source and a demo anyone can use, so they go in
 * their own section. Two of them run on n8n, and `projects` shows that side of them.
 */
export type CodeProject = {
  title: string;
  /** Short line above the title, e.g. the business area it covers. */
  tagline: string;
  summary: string;
  /** The business problem it solves, in one sentence and without numbers. */
  problem: string;
  /**
   * Screenshots in public/images/projects, shown as thumbnails in this order.
   * The first one is the cover. Crop out browser chrome before adding one:
   * an n8n canvas with the address bar still in it leaks the server URL.
   */
  shots: {
    src: string;
    caption: string;
    /**
     * "contain" fits the whole image in the frame instead of filling it.
     * Use it for n8n canvases, which are far wider than the frame and lose
     * most of the flow when cropped.
     */
    fit?: "contain";
  }[];
  stack: string[];
  /** Measured during the build. Never add a figure that wasn't. */
  facts: { value: string; label: string }[];
  /** Same rule as `Project.estimate`. Shown under the summary, never as a fact. */
  estimate?: { saved: string; basis: string };
  liveUrl?: string;
  repoUrl?: string;
  /** Its page in caseStudies.ts. */
  caseStudy?: string;
};

export const codeProjects: CodeProject[] = [
  {
    title: "AI Invoice Processing",
    tagline: "Accounts payable, end to end",
    summary:
      "An invoice PDF arrives by email or upload, AI reads it, 12 validation checks run, and a one-click approval in Slack posts it to Xero as a bill with the PDF attached. The dashboard, The Invoice Desk, marks up every invoice the way an accountant would with a red pen: each check leaves a plain-English note in the margin. It's public: try it with a sample invoice or your own PDF.",
    problem:
      "Every supplier invoice is typed into the accounting system by hand, with the maths, duplicates and purchase orders checked by eye, so mistakes and double payments slip through.",
    shots: [
      {
        src: "/images/projects/ai-invoice-processing.png",
        caption: "One invoice, read and marked up by the checks, field by field",
      },
      {
        src: "/images/projects/ai-invoice-processing-detail.png",
        caption: "A flagged invoice: the original PDF beside its 12 margin notes",
      },
      {
        src: "/images/projects/ai-invoice-processing-list.png",
        caption: "The ledger: every invoice, its status, and what the checks found",
      },
      {
        src: "/images/projects/ai-invoice-processing-flow-intake.png",
        caption:
          "Intake and extraction in n8n: fingerprint the file, read it with AI, run the checks, then ask Slack",
        fit: "contain",
      },
      {
        src: "/images/projects/ai-invoice-processing-flow-approval.png",
        caption:
          "Approval and posting: every Slack click is signature-checked, then the bill and its PDF go to Xero",
        fit: "contain",
      },
      {
        src: "/images/projects/ai-invoice-processing-flow-email.png",
        caption:
          "Email intake: a labelled Gmail message hands its PDF attachments straight to the pipeline",
        fit: "contain",
      },
      {
        src: "/images/projects/ai-invoice-processing-flow-cleanup.png",
        caption:
          "Housekeeping: demo uploads and their Slack messages are deleted after 24 hours",
        fit: "contain",
      },
    ],
    stack: ["n8n", "OpenAI", "Supabase", "Slack", "Xero", "Next.js"],
    // All four measured during the build, in the repo's own extraction eval.
    // The read time is the AI call itself: 3.4s across the eval set, 4.1s in n8n.
    // Don't take it from the live dashboard's average, which is a rolling 500
    // events with no time window and still has pre-fix runs in it. Time saved is
    // an estimate, so it goes in `estimate`, never in these measured facts.
    facts: [
      { value: "13 / 13", label: "test invoices read perfectly, every field" },
      { value: "12", label: "checks, each with a plain-English note" },
      { value: "~4s", label: "for the AI to read one invoice" },
      { value: "$0.0025", label: "in AI cost per invoice" },
    ],
    estimate: { saved: "~5 hrs/week", basis: "50 invoices/week × ~6 min each to key in and check, for a typical small business" },
    liveUrl: "https://ai-invoice-processing-six.vercel.app",
    caseStudy: "ai-invoice-processing",
    repoUrl: "https://github.com/boriborexequiel24-AM/ai-invoice-processing",
  },
  {
    title: "Lead Warden",
    tagline: "AI lead follow-up for home services",
    summary:
      "Every new lead for Copperline, a made-up Denver plumbing company, gets a reply in seconds, day or night. An AI agent reads the request and picks one next step from a fixed menu: offer visit times, book, ask a question or escalate an emergency. Rules check every message before it goes out, the owner approves any price in Slack, and quiet leads get followed up on day 1, 3 and 7, then closed on day 10. The demo is public: play the customer and chat with it.",
    problem:
      "Leads that wait hours for a reply call someone else, and a busy trade owner forgets to chase the ones who go quiet.",
    shots: [
      {
        src: "/images/projects/lead-warden.png",
        caption: "The customer's side: a made-up Denver plumber that answers at 2am",
      },
      {
        src: "/images/projects/lead-warden-owner.png",
        caption: "The owner view: median time to first reply, bookings and follow-ups",
      },
      {
        src: "/images/projects/lead-warden-lead.png",
        caption: "One lead from start to close, with the reason for every decision",
      },
      {
        src: "/images/projects/lead-warden-flow-agent.png",
        caption:
          "The agent turn in n8n: read the lead with AI, pick the next step, check it against the rules, then reply by email or Slack",
        fit: "contain",
      },
      {
        src: "/images/projects/lead-warden-flow-email.png",
        caption:
          "Email intake: every minute, labelled Gmail messages are handed to the agent, then the label comes off",
        fit: "contain",
      },
      {
        src: "/images/projects/lead-warden-flow-approval.png",
        caption:
          "Price approval: every Slack click is signature-checked, then the approved price is emailed or handed off",
        fit: "contain",
      },
      {
        src: "/images/projects/lead-warden-flow-follow-ups.png",
        caption:
          "Follow-ups: quiet leads get a message written by AI on day 1, 3 and 7, then are closed on day 10",
        fit: "contain",
      },
      {
        src: "/images/projects/lead-warden-flow-owner-action.png",
        caption:
          "Demo owner action: a visitor approves a price on the page, and the Slack message updates to match",
        fit: "contain",
      },
      {
        src: "/images/projects/lead-warden-flow-cleanup.png",
        caption: "Housekeeping: visitor leads are deleted after 24 hours",
        fit: "contain",
      },
    ],
    stack: ["n8n", "OpenAI", "Supabase", "Slack", "Gmail", "Next.js"],
    // From the repo's agent eval (35 cases) and the live demo's owner view.
    facts: [
      { value: "~8s", label: "median first reply on the live demo" },
      { value: "35 / 35", label: "test cases, right next step every time" },
      { value: "~$0.003", label: "in AI cost per reply" },
      { value: "Day 1·3·7", label: "follow-ups, then closed on day 10" },
    ],
    estimate: { saved: "~4 hrs/week", basis: "25 leads/week × ~10 min each to reply and follow up, for a typical trade business" },
    liveUrl: "https://leadwarden.vercel.app",
    caseStudy: "ai-lead-follow-up",
    repoUrl: "https://github.com/boriborexequiel24-AM/ai-lead-follow-up",
  },
  {
    title: "Kestrel Studio CRM",
    tagline: "A full CRM for a marketing agency",
    summary:
      "The CRM of Kestrel Studio, a made-up 12-person marketing agency. It follows the work from a first conversation to a signed retainer and its renewal. AI sums up a company's history, drafts the next follow-up, and answers questions about the pipeline through read-only lookups, with links to the records. Nothing is really sent. The demo is public, with no sign-up: play Maya, the Account Director, and change anything in your own private copy.",
    problem:
      "An agency running deals, proposals and renewals from spreadsheets and inboxes misses next steps and gets surprised by renewals.",
    shots: [
      {
        src: "/images/projects/kestrel-teal.png",
        caption: "The pipeline: open deals by owner and stage, with totals and overdue next steps",
      },
      {
        src: "/images/projects/kestrel-teal-home.png",
        caption: "Home: what needs Maya today, and the retainers about to end",
      },
      {
        src: "/images/projects/kestrel-teal-deal.png",
        caption: "A deal open beside the board, with its next step, a draft box and an AI summary",
      },
      {
        src: "/images/projects/kestrel-teal-ask.png",
        caption: "Ask the pipeline: next month's renewals, with a link to each record",
      },
      {
        src: "/images/projects/kestrel-teal-phone.png",
        caption: "The pipeline on a phone, one stage at a time",
        fit: "contain",
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Postgres", "OpenAI", "Vercel"],
    // From the repo's README. The cost is the average over the demo's first real calls;
    // a summary or a draft cost $0.001 or less.
    facts: [
      { value: "312", label: "tests, run against a local copy of the database" },
      { value: "~$0.003", label: "in AI cost per question" },
      { value: "5", label: "fixed read-only lookups the AI can call" },
      { value: "24 hrs", label: "until each visitor's private copy is cleared" },
    ],
    estimate: { saved: "~2 hrs/week", basis: "15 follow-up emails and account summaries/week × ~8 min each" },
    liveUrl: "https://kestrel-studio-crm.vercel.app",
    caseStudy: "custom-crm-with-ai",
    repoUrl: "https://github.com/boriborexequiel24-AM/kestrel-studio-crm",
  },
  {
    title: "Shelf Analyst",
    tagline: "An AI analyst for Shopify stores",
    summary:
      "Every morning the owner of a Shopify store gets a short email on yesterday's sales, and every Monday a report on what happened, why it likely happened and what to do this week. Slack flags products running low or selling far off their usual, and answers questions like \"how did serums do last month?\" in a thread. Every number comes from tested SQL: the AI only writes the words, and if it writes a number that isn't in the data, a summary written by code goes out instead. The dashboard is public, running on Halden Skin, a made-up skincare brand.",
    problem:
      "A store owner pieces together how yesterday went from Shopify's reports, and finds out a bestseller ran out or a promotion ate the margin only after it has cost them.",
    shots: [
      {
        src: "/images/projects/shelf-analyst.png",
        caption: "The dashboard: the last 30 days against the 30 before, with the Black Friday spike",
      },
      {
        src: "/images/projects/shelf-analyst-products.png",
        caption: "Every product with its change, margin, trend and days of stock left",
      },
      {
        src: "/images/projects/shelf-analyst-customers.png",
        caption: "New and returning customers each day, and what each discount code cost",
      },
      {
        src: "/images/projects/shelf-analyst-weekly.png",
        caption: "The Monday report: what happened, why it likely happened, and what to do this week",
      },
      {
        src: "/images/projects/shelf-analyst-pulse.png",
        caption: "The daily pulse: yesterday against the same day last week, in a short email",
      },
      {
        src: "/images/projects/shelf-analyst-slack-alert.png",
        caption: "Stock alerts in Slack, posted once, after someone clicked Mark handled",
        fit: "contain",
      },
      {
        src: "/images/projects/shelf-analyst-slack-question.png",
        caption: "Questions in Slack, answered in the thread, every number from fixed metric tools",
        fit: "contain",
      },
    ],
    stack: ["n8n", "OpenAI", "Supabase", "Shopify", "Slack", "Next.js"],
    // From the repo's README and build notes: check-sync matched Shopify's own totals
    // (orders, gross, discounts, returns, net) on the dev store for Nov 8 to Dec 7 2026;
    // 209 tests in `npm test`; ~$0.015 per weekly report at gpt-5.4-mini.
    facts: [
      { value: "0¢", label: "off Shopify's own totals on a test store" },
      { value: "209", label: "tests, checked against known answers" },
      { value: "~$0.015", label: "in AI cost per weekly report" },
      { value: "8", label: "n8n workflows, watched by a health check" },
    ],
    // Approved by Zeki on 2026-12-09.
    estimate: { saved: "~3 hrs/week", basis: "~20 min a day checking yesterday's sales and stock, plus ~1 hr writing up the week, for a typical small Shopify store" },
    liveUrl: "https://shelf-analyst.vercel.app",
    caseStudy: "shopify-ai-analyst",
    repoUrl: "https://github.com/boriborexequiel24-AM/shelf-analyst",
  },
];

export type Project = {
  title: string;
  platform: Platform;
  category: string;
  summary: string;
  /** The business problem it solves, in one sentence and without numbers. */
  problem: string;
  /**
   * What the business gets from it. It has to follow from what the workflow does, and
   * has no numbers: a measured or estimated figure goes in `estimate`.
   */
  result: string;
  tools: string[];
  /** Workflow screenshots in public/images/projects. The first one is the cover. */
  images: string[];
  /**
   * Time saved, always shown as an estimate with its basis. Built from how often the task
   * happens and how long it takes by hand: Zeki's own client figures where he gave them
   * (carrier email, Supplement Tracker, Suit Limitation), otherwise a typical volume
   * drafted with Claude and approved by Zeki on 2026-12-08. A demo with no real users says
   * "for a typical ..." in its basis. Use per-item figures when the volume isn't known.
   * e.g. { saved: "~8 hrs/week", basis: "~20 emails/day × ~5 min each" }
   */
  estimate?: { saved: string; basis: string };
  /** A demo anyone can use. */
  liveUrl?: string;
  /** Its page in caseStudies.ts. */
  caseStudy?: string;
  /** Shown large at the top of Work, in list order. The rest go in the list below them. */
  featured?: boolean;
  /**
   * The part of the cover a featured card zooms in on, so the canvas is readable at card
   * size: x and y are the point that stays put (in %), zoom how far in. The full
   * screenshot still opens on click.
   */
  focus?: { x: number; y: number; zoom: number };
};

export const projects: Project[] = [
  {
    title: "Lead Processing + Inbound Carrier Email Automation",
    images: ["/images/projects/lead-processing-carrier-email.png"],
    platform: "n8n",
    category: "CRM Automation",
    summary:
      "Monitors carrier Gmail, AI-classifies claim data with OpenAI, parses PDF attachments, syncs JobNimbus contacts, jobs and tasks, and assigns leads via round-robin with dashboard logging.",
    problem:
      "Carrier emails piled up in a shared inbox, and each one was read, sorted and typed into JobNimbus by hand, so leads waited and some reps got more than others.",
    result: "No missed leads, no manual CRM entry, and leads split evenly across reps.",
    tools: ["n8n", "JobNimbus", "OpenAI", "Gmail"],
    // From Zeki (2026-11-12): 20 emails/day normally, up to 40 when busy, 5-10 min each by hand.
    // Low end: 20 × 5 min × 5 days ≈ 8.3 hrs/week. High end: 40 × 10 min × 5 days ≈ 33 hrs/week.
    estimate: { saved: "8+ hrs/week", basis: "20 to 40 carrier emails/day × 5 to 10 min each" },
    caseStudy: "insurance-email-automation",
    featured: true,
    focus: { x: 14, y: 60, zoom: 2 },
  },
  // The n8n side of three projects in `codeProjects`. Each cover is that project's own
  // n8n screenshots, stacked on one canvas at the same zoom.
  {
    title: "AI Invoice Processing",
    images: ["/images/projects/ai-invoice-processing-n8n.png"],
    platform: "n8n",
    category: "AI Workflow",
    summary:
      "Four workflows take an invoice from Gmail or an upload to Xero: OpenAI reads the PDF, validation checks run, and a signature-checked Slack click approves it and posts the bill with its PDF attached.",
    problem:
      "Every supplier invoice was typed into the accounting system by hand, with the maths and duplicates checked by eye, so mistakes and double payments slipped through.",
    result: "No manual data entry, repeat uploads caught, and nothing posted without approval.",
    tools: ["n8n", "OpenAI", "Slack", "Xero"],
    estimate: { saved: "~5 hrs/week", basis: "50 invoices/week × ~6 min each to key in and check, for a typical small business" },
    liveUrl: "https://ai-invoice-processing-six.vercel.app",
    caseStudy: "ai-invoice-processing",
  },
  {
    title: "Supplement Tracker",
    images: ["/images/projects/supplement-tracker-n8n.png"],
    platform: "n8n",
    category: "AI Workflow",
    summary:
      "Five workflows chase insurance supplements to a decision: AI drafts each one from the estimate, measurements and photos, a coordinator approves it, follow-ups go out on day 10 and 20, and stalled or short-paid ones raise an escalation task.",
    problem:
      "Supplements were drafted by hand, then went quiet at the carrier, and nobody noticed for weeks, holding up money the contractor was owed.",
    result: "No supplement goes quiet unnoticed, no price invented by AI, and nothing sent without approval.",
    tools: ["n8n", "OpenAI", "Google Sheets", "Google Drive", "Gmail"],
    // From Zeki (2026-12-02): 15 min to draft and send a supplement by hand, 5 min per
    // follow-up and per reply logged. Also counted by the workflows' Time Saved nodes in n8n.
    estimate: { saved: "15 min/supplement", basis: "drafting and sending each one by hand, plus 5 min per follow-up and per reply logged" },
    featured: true,
    focus: { x: 76, y: 20, zoom: 2 },
  },
  {
    title: "Lead Warden: AI Lead Follow-Up",
    images: ["/images/projects/lead-warden-n8n.png"],
    platform: "n8n",
    category: "AI Workflow",
    summary:
      "Six workflows answer every new lead: AI reads the message, picks one next step and replies by email, the owner approves prices in Slack, and quiet leads get a follow-up on day 1, 3 and 7.",
    problem:
      "Leads that wait hours for a reply call someone else, and a busy owner forgets to chase the ones who go quiet.",
    result: "Replies in seconds, day or night, no forgotten follow-ups, and no price sent without approval.",
    tools: ["n8n", "OpenAI", "Gmail", "Slack"],
    estimate: { saved: "~4 hrs/week", basis: "25 leads/week × ~10 min each to reply and follow up, for a typical trade business" },
    liveUrl: "https://leadwarden.vercel.app",
    caseStudy: "ai-lead-follow-up",
  },
  {
    title: "Shelf Analyst: AI Analyst for Shopify",
    images: ["/images/projects/shelf-analyst-n8n.png"],
    platform: "n8n",
    category: "AI Workflow",
    summary:
      "Eight workflows run a Shopify store's reporting: an hourly Shopify sync, a daily pulse and a Monday report written by OpenAI and checked number by number, Slack alerts for stock and unusual sales with Snooze and Mark handled buttons, answers to questions in Slack, and a health check that holds reports while data is late.",
    problem:
      "A store owner pieces together how yesterday went from Shopify's reports, and finds out a bestseller ran out or a promotion ate the margin only after it has cost them.",
    result: "The day's numbers arrive on their own, stock and sales problems are flagged the next morning, and no report goes out with a wrong or stale number.",
    tools: ["n8n", "OpenAI", "Shopify", "Slack", "Gmail"],
    estimate: { saved: "~3 hrs/week", basis: "~20 min a day checking yesterday's sales and stock, plus ~1 hr writing up the week, for a typical small Shopify store" },
    liveUrl: "https://shelf-analyst.vercel.app",
    caseStudy: "shopify-ai-analyst",
  },
  {
    title: "Suit Limitation Tracker",
    images: ["/images/projects/suit-limitation-tracker-n8n.png"],
    platform: "n8n",
    category: "Deadline Tracking",
    summary:
      "Checks every open claim each morning: the suit deadline comes from a carrier rules table (no AI), alerts count down to the last business day before it at 90, 60 and 30 days, the 90-day alert raises an attorney referral packet task, and a daily summary goes out even when nothing is due.",
    problem:
      "Suit deadlines were counted by hand for every open claim, and one missed date can mean a claim that can no longer go to court.",
    result: "No suit deadline slips by: every claim checked daily, missing data flagged, and a silent morning means the tracker stopped.",
    tools: ["n8n", "Google Sheets", "Gmail"],
    // From Zeki (2026-12-02): 10 min to look up the rule, count the date and check the calendar
    // for each open claim, and 10 min to write up and send each packet task. Also counted by the
    // workflow's Time Saved nodes in n8n.
    estimate: { saved: "10 min/claim checked", basis: "looking up the carrier rule and counting the deadline by hand, plus 10 min per attorney packet task" },
    featured: true,
    focus: { x: 94, y: 40, zoom: 2 },
  },
  // Built 2026-12-02 for a made-up dental clinic. Calls come from a local page, so no live demo.
  {
    title: "AI Voice Receptionist",
    images: ["/images/projects/voice-receptionist-n8n.png"],
    platform: "n8n",
    category: "Voice / Calling",
    summary:
      "Ava answers calls for a dental clinic through Vapi: she books appointments in Google Calendar, answers questions only from the clinic's fact sheet, takes messages and flags emergencies to Slack. Three n8n workflows do the work behind each tool and log every call with a summary.",
    problem:
      "A busy front desk misses calls, and every missed call is a patient who may book somewhere else.",
    result: "Every call answered, nothing booked without a full read-back, and no made-up answers or prices.",
    tools: ["n8n", "Vapi", "OpenAI", "Google Calendar", "Google Sheets", "Slack"],
    estimate: { saved: "~5 hrs/week", basis: "15 calls/day × ~4 min each, 5 days a week, for a typical clinic" },
  },
  // Built and tested 2026-12-02 for a made-up wedding photography studio, sample data only.
  // Its estimate is a typical volume (see `Project.estimate`), not the workflows' Time Saved nodes.
  {
    title: "Wedding Inquiry Follow-Up",
    images: ["/images/projects/wedding-inquiry-follow-up-n8n.png"],
    platform: "n8n",
    category: "Email Automation",
    summary:
      "Reads each open wedding inquiry's Gmail thread to see who owes a reply. If the couple wrote last and nobody answered, the team gets one alert. If the studio wrote last and the couple went quiet, two follow-ups go out in the same thread. Each send is claimed in a Google Sheet first, and when Gmail times out the workflow checks the thread before trying again.",
    problem:
      "Inquiries got lost in a busy inbox, and follow-ups to quiet couples depended on someone remembering, with the risk of sending one twice.",
    result: "No inquiry slips by unanswered, and no couple ever gets the same follow-up twice, even when Gmail can't say whether it sent.",
    tools: ["n8n", "Gmail", "Google Sheets"],
    estimate: { saved: "~2 hrs/week", basis: "checking ~15 open inquiry threads a day × ~1.5 min, 5 days a week, for a typical studio" },
    featured: true,
    focus: { x: 38, y: 0, zoom: 2 },
  },
  {
    title: "AI UGC Content Automation System",
    images: ["/images/projects/ai-ugc-content-automation.png"],
    platform: "n8n",
    category: "Content Pipeline",
    summary:
      "Scheduled multi-model prompting, Nano Banana image generation, ElevenLabs voiceover, video generation, and approval routing with Cloudinary uploads.",
    problem:
      "Each content asset was made by hand across several AI tools, which capped how much the client could produce.",
    result: "Less manual effort, faster turnaround, and output that scales.",
    tools: ["n8n", "ElevenLabs", "Nano Banana", "Cloudinary"],
    estimate: { saved: "~45 min/asset", basis: "writing the script, making the image and voiceover, and uploading each one by hand" },
  },
  {
    title: "Carrier Follow-Up Sequence",
    images: ["/images/projects/carrier-followup-sequence.png"],
    platform: "n8n",
    category: "CRM Automation",
    summary:
      "Calculates days since last carrier activity and routes claims into 14- and 21-day escalation reminders with webhook-driven sheet sync.",
    problem:
      "Nobody tracked how long a claim had gone quiet at the carrier, so follow-ups came late or not at all.",
    result: "No forgotten follow-ups and no manual date tracking.",
    tools: ["n8n", "JobNimbus", "Google Sheets", "Gmail"],
    estimate: { saved: "~5 min/claim checked", basis: "looking up the last carrier contact and counting the days by hand" },
  },
  {
    title: "AI Image Generation with Nano Banana Pro",
    images: ["/images/projects/ai-image-generation-nano-banana.png"],
    platform: "n8n",
    category: "AI Workflow",
    summary:
      "Multi-modal image generation supporting text-to-image, image-to-image, and multi-image composition via the Kie.ai API.",
    problem:
      "Every image request meant repeating the same steps by hand in a separate tool.",
    result: "Time saved on image creation, with three image modes in one workflow.",
    tools: ["n8n", "Kie.ai", "Webhook", "HTTP Request"],
    estimate: { saved: "~10 min/image", basis: "writing the prompt, running it in a separate tool and saving the result by hand" },
  },
  {
    title: "Outbound Lead Qualifier with Vapi",
    images: ["/images/projects/outbound-lead-qualifier-vapi.png"],
    platform: "n8n",
    category: "Voice / Calling",
    summary:
      "Form submissions trigger AI voice calls through Vapi; call outcomes are tracked and logged to Google Sheets.",
    problem:
      "New form leads waited for someone to call them back, and call outcomes were rarely written down.",
    result: "Leads called as soon as they submit, no manual dialing, and every call outcome logged.",
    tools: ["n8n", "Vapi", "Google Sheets", "Webhook"],
    estimate: { saved: "~5 min/lead", basis: "dialling each lead and logging the outcome by hand" },
  },
  {
    title: "Facebook AI Agent",
    images: ["/images/projects/facebook-ai-agent.png"],
    platform: "n8n",
    category: "AI Workflow",
    summary: "Webhook-driven Facebook Messenger agent backed by OpenRouter and Google Gemini.",
    problem:
      "Questions on Messenger went unanswered outside business hours.",
    result: "Faster replies on Messenger, day and night.",
    tools: ["n8n", "OpenRouter", "Google Gemini", "Facebook"],
    estimate: { saved: "~3 min/message", basis: "reading and answering each Messenger question by hand" },
  },
  {
    title: "Inbox Intelligence Router",
    images: ["/images/projects/inbox-intelligence-router.png"],
    platform: "n8n",
    category: "Email Automation",
    summary: "AI text classifier that routes Gmail messages into separate downstream workflows based on intent.",
    problem:
      "Every email had to be read and sorted by hand before anyone could act on it, so urgent ones sat in the pile.",
    result: "No manual inbox sorting, urgent emails flagged, and replies drafted automatically.",
    tools: ["n8n", "Gmail", "Claude"],
    estimate: { saved: "~1 min/email", basis: "reading and sorting each email by hand before acting on it" },
  },
  {
    title: "Task Completion Accounting Workflow",
    images: ["/images/projects/task-completion-accounting-workflow.png"],
    platform: "Make",
    category: "Reporting",
    summary:
      "Completing an Asana task generates a Xero transaction-level report and attaches the CSV back to the task.",
    problem:
      "After each finished task, someone pulled a Xero report by hand and attached it to the task.",
    result: "No manual report building, and the report is ready when the task is done.",
    tools: ["Make", "Asana", "Xero", "Google Sheets"],
    estimate: { saved: "~15 min/report", basis: "pulling the Xero report, exporting the CSV and attaching it to the task by hand" },
  },
  {
    title: "Auto-Sort Gmail Attachments",
    images: ["/images/projects/auto-sort-gmail-attachments.png"],
    platform: "Make",
    category: "Email Automation",
    summary: "AI classifies inbound Gmail attachments and files them into the correct Google Drive folders.",
    problem:
      "Attachments stayed buried in Gmail or got saved to the wrong Drive folder.",
    result: "No manual filing, every file logged, and attachments that are easy to find.",
    tools: ["Make", "Gmail", "Google Drive"],
    estimate: { saved: "~2 min/attachment", basis: "downloading each file and saving it to the right Drive folder by hand" },
  },
  {
    title: "Asana CRM Lead Engagement Automation",
    images: ["/images/projects/asana-crm-lead-engagement.png"],
    platform: "Zapier",
    category: "CRM Automation",
    summary:
      "30-step Zapier workflow that routes leads through follow-ups, quotes, approvals, and closures based on Asana task status.",
    problem:
      "Leads moved through Asana, but the email at each stage was sent by hand, so some went out late or never.",
    result: "No forgotten follow-ups, and consistent emails at every stage.",
    tools: ["Zapier", "Asana", "Gmail", "Google Drive"],
    estimate: { saved: "~5 min/email", basis: "writing and sending each stage's email by hand" },
  },
  {
    title: "AI Content Repurposing",
    images: ["/images/projects/ai-content-repurposing.png"],
    platform: "Zapier",
    category: "Content Pipeline",
    summary: "Transcribes a single source video and republishes it as platform-tailored posts on Facebook and LinkedIn.",
    problem:
      "Turning one video into posts for each platform meant slow, repetitive writing every time.",
    result: "Time saved on every post: one video becomes content for two platforms.",
    tools: ["Zapier", "Google Drive", "AI by Zapier", "LinkedIn"],
    estimate: { saved: "~30 min/video", basis: "transcribing the video and writing a post for each platform by hand" },
  },
  {
    title: "Lead Capture with Instant Follow-Up",
    images: ["/images/projects/lead-capture-part1.png", "/images/projects/lead-capture-part2.png"],
    platform: "GoHighLevel",
    category: "CRM Automation",
    summary:
      "Captures inbound leads and triggers instant SMS follow-up, scheduled calls, and tag-based response handling.",
    problem:
      "New leads waited for a reply, and many went cold before anyone called.",
    result: "No missed leads, an instant first reply, and no manual chasing.",
    tools: ["GoHighLevel", "SMS", "Calls"],
    estimate: { saved: "~5 min/lead", basis: "texting each new lead and setting up the call by hand" },
  },
];

export const certifications = [
  { platform: "Zapier", title: "AI Automation with Zapier", date: "Oct 2025", image: "/images/certs/zapier.webp" },
  { platform: "Make", title: "AI Automation with Make.com", date: "Nov 2025", image: "/images/certs/make.webp" },
  { platform: "n8n", title: "AI Automation with n8n", date: "Dec 2025", image: "/images/certs/n8n.webp" },
].map((c) => ({ ...c, issuer: "Technical Virtual Assistants PH" }));

// How I'm open to working. Deliberately no rates: what the work costs depends
// on what it is, and that comes out of the conversation, not a card on a page.
export const engagement = {
  intro: {
    title: "What a first conversation looks like",
    body: "About twenty minutes. You walk me through the role or the process you want fixed, I tell you how I'd approach it and whether I'm the right person for it. If it's a fit we talk about scope and terms from there.",
    cta: "Start a conversation",
  },
  openTo: [
    {
      kind: "Employment",
      name: "A role on your team",
      blurb: "Full-time or part-time, remote. Automation, AI integration, or operations engineering.",
      points: [
        "Owns systems end to end, from design to handover",
        "Works inside the stack you already run",
        "Writes the documentation as it goes",
      ],
    },
    {
      kind: "Project work",
      name: "A scoped project",
      blurb: "One process, built properly and handed over. Scope agreed in writing before anything starts.",
      points: [
        "Scope and success criteria set up front",
        "Built, tested against real cases, documented",
        "Handover so your team can run it without me",
      ],
    },
    {
      kind: "Retainer",
      name: "Ongoing support",
      blurb: "Keeping live automations healthy once they're carrying real work.",
      points: [
        "Monitoring, fixes, and changes as the process changes",
        "Extensions to systems already in production",
        "A direct line, not a ticket queue",
      ],
    },
  ],
  // Plain facts. The client regions come from the roles in Experience.
  facts: [
    { label: "Working", value: "Remote from the Philippines, with US and EU clients" },
    { label: "Open to", value: "Full-time, part-time, or contract" },
  ],
};

export const faq = [
  {
    question: "What do you automate?",
    answer:
      "Work that piles up in inboxes, spreadsheets and CRMs: intake, follow-ups, approvals, document processing and reporting. AI does the reading a person used to do, and a person still approves what matters.",
  },
  {
    question: "Which tools do you work with?",
    answer:
      "Mostly n8n, plus Make, Zapier and GoHighLevel, connected to the CRM, email and accounting tools you already use. For AI I use OpenAI, Claude and Gemini. When a workflow needs its own app, I build it with Next.js and Supabase.",
  },
  {
    question: "Do you work with clients outside the Philippines?",
    answer:
      "Yes. I work remotely, and my clients so far have been in the US and the Netherlands. I'm open to full-time, part-time and contract work.",
  },
  {
    question: "What happens first, and what does it cost?",
    answer:
      "A short call where you walk me through the process. I tell you how I'd approach it and whether I'm the right person for it. The cost depends on the work, so there's no fixed rate here. The scope is agreed in writing before anything starts.",
  },
  {
    question: "Can my team run it without you?",
    answer:
      "Yes. A project is tested against real cases, documented and handed over so your team can run it. If you'd rather not look after it yourselves, I also do ongoing support: monitoring, fixes and changes.",
  },
];

export const nav = [
  { label: "AI Apps", href: "#ai-apps" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
