import type { ReactNode } from "react";
import type { MetaFunction } from "@remix-run/node";
import { ChevronDown } from "lucide-react";
import { auditPrompt, openSource } from "~/data/profile";
import { Brick } from "~/components/BrickPile";
import CopyButton from "~/components/CopyButton";

export const meta: MetaFunction = () => ({
  title: "Free resources, Rajesh David Babu",
  description: "My Claude Code setup, the CI audit prompt we use, and open source projects. Free to copy.",
});

const setupSteps = [
  ["A rules file", "CLAUDE.md at the root of your repo, read at the start of every session."],
  ["Skills for the jobs you repeat", "So everyone's Claude does the job the same way."],
  ["Hooks that can say no", "Code that runs before every command, so a hard rule can't be forgotten."],
  ["A few plugins, and a review on every pull request", "A second pair of eyes before anything merges."],
];

const quiet = "text-text-secondary dark:text-d-text-secondary";

type ItemProps = { id?: string; brick: string; title: string; note: string; action: ReactNode; more?: string; children?: ReactNode };

const Item = ({ id, brick, title, note, action, more, children }: ItemProps) => (
  <li id={id} className="scroll-mt-20 border-t border-line py-6 last:border-b dark:border-d-line">
    <div className="grid grid-cols-[40px_1fr] gap-x-5 sm:grid-cols-[40px_1fr_auto]">
      <Brick id={brick} className="mt-1.5" />
      <div className="min-w-0">
        <h3 className="text-[17px] font-semibold leading-snug">{title}</h3>
        <p className={`mt-1 leading-relaxed ${quiet}`}>{note}</p>
      </div>
      <div className="col-start-2 mt-3 sm:col-start-3 sm:mt-0 sm:pl-3 sm:text-right">{action}</div>
    </div>
    {children && (
      <details className="disclosure mt-3 pl-[60px] max-w-sm:pl-0">
        <summary className={`inline-flex max-w-sm:ml-[60px] cursor-pointer items-center gap-1.5 py-1 text-sm transition-colors hover:text-text-primary dark:hover:text-d-text-primary ${quiet}`}>
          {more}
          <ChevronDown size={15} aria-hidden />
        </summary>
        <div className="mt-4">{children}</div>
      </details>
    )}
  </li>
);

const GitHubLink = ({ href, name }: { href: string; name: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link whitespace-nowrap" aria-label={`Open ${name} on GitHub`}>
    Open on GitHub
  </a>
);

export default function Resources() {
  return (
    <>
      <h1 className="serif text-[1.75rem] font-bold leading-tight tracking-tight">Free resources</h1>
      <p className="mt-3 text-[17px] leading-relaxed">Things I've made, free to copy.</p>

      <h2 className="serif mt-14 text-xl font-bold tracking-tight">Working with AI agents</h2>
      <ul className="mt-5">
        <Item
          id="claude-code-setup"
          brick="claude"
          title="My Claude Code setup"
          note="The setup that keeps our agents on our rules while they open pull requests all day."
          action={<GitHubLink href="https://github.com/rajeshdavidbabu/claude-code-setup" name="my Claude Code setup" />}
          more="See the four parts"
        >
          <ol className="space-y-4">
            {setupSteps.map(([title, note], i) => (
              <li key={title} className="grid grid-cols-[20px_1fr] gap-2">
                <span className={`tabular-nums ${quiet}`}>{i + 1}</span>
                <span>
                  {title}
                  <span className={`mt-0.5 block ${quiet}`}>{note}</span>
                </span>
              </li>
            ))}
          </ol>
        </Item>
        <Item
          id="ci-prompt"
          brick="terminal"
          title="Find wasted CI minutes"
          note="A prompt that shows where your GitHub Actions minutes go. It changes nothing until you approve the plan."
          action={<CopyButton text={auditPrompt} label="Copy prompt" />}
          more="Read the prompt"
        >
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-lg bg-mist p-4 font-mono text-[13px] leading-relaxed dark:bg-d-mist">
            {auditPrompt}
          </pre>
        </Item>
      </ul>

      <h2 className="serif mt-16 text-xl font-bold tracking-tight">Open source</h2>
      <ul className="mt-5">
        {openSource.map((p) => (
          <Item
            key={p.name}
            brick="github"
            title={p.name}
            note={p.note}
            action={<GitHubLink href={p.href} name={p.name} />}
          />
        ))}
      </ul>
    </>
  );
}
