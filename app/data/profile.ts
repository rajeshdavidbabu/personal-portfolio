export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/rajtriesai/" },
  { label: "YouTube", href: "https://www.youtube.com/@rajtriesai" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rajesh-babu-56270046/" },
  { label: "X", href: "https://x.com/rajeshdavidbabu" },
  { label: "TikTok", href: "https://www.tiktok.com/@rajtriesai" },
  { label: "GitHub", href: "https://github.com/rajeshdavidbabu" },
];

export const email = "rajeshdavid.b@gmail.com";

export const cities = [
  {
    name: "London",
    story: "I came over with Accenture and worked for the UK's largest retailer, after airline and pharma clients.",
  },
  {
    name: "Berlin",
    story:
      "About eight years. I went from full stack engineer to staff engineer at Axel Springer, then Head of Frontend at Oviva, where the team grew from 3 to 10, and Head of Engineering at traide AI.",
  },
  {
    name: "Prague",
    story:
      "Home now. I was a technical lead at Oak's Lab, taking client products from a blank repo to production, and then co-founded Billbrain. Claude Code agents write most of our code while we decide what ships.",
  },
];

export type Role = {
  years: string;
  title: string;
  company: string;
  href?: string;
  place: string;
  note: string;
  steps?: string[];
  current?: boolean;
};

// From Raj's LinkedIn experience section (read 27 Dec 2026), newest first.
export const roles: Role[] = [
  {
    years: "2026 – now",
    title: "Co-founder & CTO",
    company: "Billbrain",
    href: "https://billbrain.se/en/",
    place: "Prague",
    note: "Invoice checks for construction companies, built with a team of AI agents and a two-person crew.",
    current: true,
  },
  {
    years: "2025 – 2026",
    title: "Technical Lead",
    company: "Oak's Lab",
    place: "Prague",
    note: "Took client products from a blank repo to production: stack, system design, CI/CD and the team.",
  },
  {
    years: "2024 – 2025",
    title: "Head of Engineering",
    company: "traide AI",
    place: "Berlin",
    note: "AI product classification for customs compliance, thousands of predictions an hour.",
  },
  {
    years: "2024",
    title: "Entrepreneur in Residence",
    company: "Antler",
    place: "Berlin",
    note: "Startup ideas, co-founder matching, prototypes and pitch decks.",
  },
  {
    years: "2021 – 2024",
    title: "Head of Frontend Engineering",
    company: "Oviva",
    place: "Berlin",
    note: "Rebuilt the frontend as micro-frontends and grew the team from 3 to 10 engineers.",
    steps: ["Engineering Lead, 2021"],
  },
  {
    years: "2019 – 2021",
    title: "Staff Software Engineer",
    company: "Axel Springer",
    place: "Berlin",
    note: "Event-driven Node.js services and a high-traffic Vue and GraphQL app.",
    steps: ["Senior Software Engineer, 2019"],
  },
  {
    years: "2017 – 2019",
    title: "Full Stack Engineer",
    company: "Adikteev",
    place: "Berlin",
    note: "An in-house demand-side ad platform, frontend to AWS.",
  },
  {
    years: "2013 – 2017",
    title: "Software Engineering Senior Analyst",
    company: "Accenture",
    place: "Bengaluru / London",
    note: "Airline, pharma and retail clients, ending on the UK's largest retailer.",
    steps: ["Software Engineering Associate, 2013"],
  },
  {
    years: "2012",
    title: "First jobs",
    company: "IBM and freelance",
    place: "Bengaluru",
    note: ".NET apps for banks, then web apps for restaurants in my home city.",
  },
];

export const auditPrompt = `You are auditing this repo's GitHub Actions for wasted minutes. Change no files until I approve a plan.

1. Map: every workflow in .github/workflows, its triggers (push, pull_request, review, comment, label, schedule, workflow_run) and jobs. Flag anything a bot can trigger (review bots, comment bots, Dependabot).

2. Measure the last 30 days with gh api (runs and their jobs). Billing rounds each job up to a whole minute, so sum per-job minutes rounded up, not run durations. Per workflow: runs, billed minutes, share of total, bot vs human triggers, minutes spent on cancelled or superseded runs. Cross-check against the billing usage page.

3. Tests: compare the test step's time with the time the test runner reports for the tests themselves. Look for a new process per test file and missing caches (dependencies, typecheck, lint).

4. Skippable work: docs-only PRs running the full pipeline, and checks re-run by events that can't change their result (bot reviews, comments). Secret and security scans always run.

5. Selective tests: could PRs run only the tests reachable from the changed files, with the full suite on the main branch? Run everything on dependency, lockfile, config, schema or CI changes, deleted files, or when unsure.

Then give me one table ranked by minutes saved per month: problem, evidence, fix, risk, how to test it safely.

Rules: never remove or rename a required check, and never skip a required job with a job-level if (a skipped job counts as passed). Any fix that skips tests runs in shadow mode next to the full run until it has caught every failing test. Add a test-count check so a narrowed run can't quietly run fewer tests.`;

export const openSource = [
  {
    name: "shadcn-pdf-with-highlights",
    href: "https://github.com/rajeshdavidbabu/shadcn-pdf-with-highlights",
    note: "A PDF viewer that highlights the passages a RAG answer came from.",
  },
  {
    name: "remix-shadcn-starter",
    href: "https://github.com/rajeshdavidbabu/remix-shadcn-starter",
    note: "Remix with shadcn/ui and dark mode, ready to build on.",
  },
  {
    name: "pdf-chat-ai",
    href: "https://github.com/rajeshdavidbabu/pdf-chat-ai",
    note: "A Next.js app to chat with your PDF files.",
  },
];
