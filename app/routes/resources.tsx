import type { MetaFunction } from "@remix-run/node";
import { auditPrompt, openSource } from "~/data/profile";
import CopyPrompt from "~/components/CopyPrompt";

export const meta: MetaFunction = () => ({
  title: "Free resources for engineers | Rajesh David Babu",
  description: "My Claude Code setup, the CI audit prompt we use, and open-source starters. Free to copy.",
});

const setupSteps = [
  ["A rules file", "CLAUDE.md at the root of your repo, read at the start of every session."],
  ["Skills for the jobs you repeat", "So everyone's Claude does the job the same way."],
  ["Hooks that can say no", "Code that runs before every command, so a hard rule can't be forgotten."],
  ["A few plugins, and a review on every pull request", "A second pair of eyes before anything merges."],
];

export default function Resources() {
  return (
    <div className="pt-6 md:pt-14">
      <h1 className="serif text-[2.4rem] font-bold leading-tight tracking-tight md:text-5xl">Free resources</h1>
      <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-text-secondary dark:text-d-text-secondary">
        Things I use myself while building Billbrain. Copy them, change them, make them yours.
      </p>

      <section className="mt-14 grid gap-10 rounded-2xl bg-mist p-7 dark:bg-d-mist md:grid-cols-[1fr_1.1fr] md:p-10">
        <div>
          <p className="text-sm font-medium text-secondary">Free on GitHub, MIT licence</p>
          <h2 className="serif mt-2 text-[1.75rem] font-bold leading-snug tracking-tight">My Claude Code setup</h2>
          <p className="mt-4 max-w-[46ch] leading-relaxed">
            We're two people, and Claude Code agents open pull requests for us all day. This is the setup that keeps
            them on our rules. You don't need fifty skills. You need these four things, in this order.
          </p>
          <a
            href="https://github.com/rajeshdavidbabu/claude-code-setup"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex rounded-full bg-primary px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#245ed0]"
          >
            Get the setup on GitHub
          </a>
        </div>
        <ol className="space-y-5">
          {setupSteps.map(([title, note], i) => (
            <li key={title} className="grid grid-cols-[32px_1fr] gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background text-sm font-semibold tabular-nums text-primary ring-1 ring-line dark:bg-d-background dark:text-d-primary dark:ring-d-line">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-0.5 text-[15px] leading-relaxed text-text-secondary dark:text-d-text-secondary">{note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="ci-prompt" className="mt-20 scroll-mt-28">
        <h2 className="serif text-2xl font-bold tracking-tight md:text-[1.75rem]">Find wasted CI minutes</h2>
        <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed">
          In November our agents opened about 700 pull requests, and GitHub Actions climbed to about 46,000 minutes a
          month. This is the prompt I use to find where those minutes go. It only reads and measures, and it changes
          nothing until you approve the plan.
        </p>
        <div className="mt-7">
          <CopyPrompt text={auditPrompt} />
        </div>
      </section>

      <section className="mt-20">
        <h2 className="serif text-2xl font-bold tracking-tight md:text-[1.75rem]">Older open source</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line dark:divide-d-line dark:border-d-line">
          {openSource.map((p) => (
            <li key={p.name}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 hover:text-primary dark:hover:text-d-primary"
              >
                <span className="font-semibold">{p.name}</span>
                <span className="text-[15px] text-text-secondary dark:text-d-text-secondary">{p.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
