import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import { auditPrompt } from "~/data/profile";
import CopyPrompt from "~/components/CopyPrompt";
import ThemeToggle from "~/components/ThemeToggle";

export const meta: MetaFunction = () => ({
  title: "Free resources, Rajesh David Babu",
  description: "My Claude Code setup and the CI audit prompt we use. Free to copy.",
});

const setupSteps = [
  ["A rules file", "CLAUDE.md at the root of your repo, read at the start of every session."],
  ["Skills for the jobs you repeat", "So everyone's Claude does the job the same way."],
  ["Hooks that can say no", "Code that runs before every command, so a hard rule can't be forgotten."],
  ["A few plugins, and a review on every pull request", "A second pair of eyes before anything merges."],
];

export default function Resources() {
  return (
    <>
      <header className="flex items-start justify-between gap-6">
        <div>
          <Link to="/" className="text-text-secondary hover:text-text-primary dark:text-d-text-secondary dark:hover:text-d-text-primary">
            Rajesh David Babu
          </Link>
          <h1 className="serif mt-1 text-xl font-bold tracking-tight">Free resources</h1>
        </div>
        <ThemeToggle />
      </header>

      <section className="mt-14">
        <h2 className="text-[15px] font-medium">My Claude Code setup</h2>
        <p className="mt-4">
          We're two people, and Claude Code agents open pull requests for us all day. This is the setup that keeps them
          on our rules. You don't need fifty skills. You need these four things, in this order.
        </p>
        <ol className="mt-6 space-y-4">
          {setupSteps.map(([title, note], i) => (
            <li key={title} className="grid grid-cols-[20px_1fr] gap-2">
              <span className="tabular-nums text-text-secondary dark:text-d-text-secondary">{i + 1}</span>
              <span>
                {title}
                <span className="mt-0.5 block text-text-secondary dark:text-d-text-secondary">{note}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-7">
          <a
            href="https://github.com/rajeshdavidbabu/claude-code-setup"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Get the setup on GitHub
          </a>
        </p>
      </section>

      <section id="ci-prompt" className="mt-16 scroll-mt-10">
        <h2 className="text-[15px] font-medium">Find wasted CI minutes</h2>
        <p className="mb-6 mt-4">
          In November our agents opened about 700 pull requests, and GitHub Actions climbed to about 46,000 minutes a
          month. This prompt finds where those minutes go. It changes nothing until you approve the plan.
        </p>
        <CopyPrompt text={auditPrompt} />
      </section>
    </>
  );
}
