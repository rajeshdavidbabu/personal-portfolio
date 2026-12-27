import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import { roles, socials } from "~/data/profile";
import Timeline from "~/components/Timeline";
import Flock from "~/components/Flock";

export const meta: MetaFunction = () => ({
  title: "Rajesh David Babu: co-founder & CTO of Billbrain",
});

export default function Index() {
  return (
    <div className="space-y-24 md:space-y-28">
      <section className="hero relative">
        <div className="absolute inset-x-[-1.5rem] -top-6 bottom-[-3rem] -z-0 overflow-hidden md:-top-14 lg:inset-x-[-6rem]">
          <Flock />
        </div>
        <div className="relative grid items-center gap-10 pt-6 md:grid-cols-[1fr_240px] md:pt-14">
        <div>
          <h1 className="serif text-[2.6rem] font-bold leading-[1.15] tracking-tight md:text-[3.5rem]">
            Hi, I'm Raj.
          </h1>
          <p className="serif mt-6 max-w-[34ch] text-[1.3rem] leading-[1.7] text-text-primary/90 dark:text-d-text-primary/90 md:text-[1.45rem]">
            I'm the co-founder and CTO of Billbrain, and I build it with a team of AI agents.
          </p>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-text-secondary dark:text-d-text-secondary">
            Before that I spent 14 years as a software engineer and engineering lead in Bengaluru, London, Berlin and
            Prague. I post short videos about building software with AI, without the hype.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary dark:border-d-line dark:hover:border-d-primary dark:hover:text-d-primary"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <img
          src="/raj.jpg"
          alt="Raj, looking into the camera at his desk"
          width={240}
          height={240}
          className="h-40 w-40 rounded-full object-cover ring-1 ring-line dark:ring-d-line max-w-md:order-first md:h-60 md:w-60"
        />
        </div>
      </section>

      <section>
        <h2 className="serif text-2xl font-bold tracking-tight md:text-[1.75rem]">What I'm working on</h2>
        <div className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-[1fr_1fr]">
          <p className="max-w-[52ch] text-[17px] leading-relaxed">
            <a href="https://billbrain.se/en/" target="_blank" rel="noopener noreferrer" className="text-link">
              Billbrain
            </a>{" "}
            checks every invoice line against your contracts and price lists before anyone approves it. We build it for
            construction companies in Sweden, and there are two of us.
          </p>
          <ul className="space-y-4 text-[17px] leading-relaxed">
            <li className="border-l-2 border-primary pl-4 dark:border-d-primary">
              Our software factory runs on Claude Code and the GitHub CLI. In December it merged 470 pull requests, and
              224 of them came from my co-founder, who doesn't write code.
            </li>
            <li className="border-l-2 border-line pl-4 dark:border-d-line">
              Every pull request passes four automated checks before Claude merges it. Prod releases still need a human.
            </li>
            <li className="border-l-2 border-line pl-4 dark:border-d-line">In December we passed our ISO 27001 audit.</li>
          </ul>
        </div>
      </section>

      <section className="rounded-2xl bg-mist p-7 dark:bg-d-mist md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="serif text-2xl font-bold tracking-tight md:text-[1.75rem]">Free for engineers</h2>
          <Link to="/resources" className="text-link text-[15px]">
            See all free resources
          </Link>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          <a
            href="https://github.com/rajeshdavidbabu/claude-code-setup"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl bg-background p-6 ring-1 ring-line transition hover:ring-primary dark:bg-d-background dark:ring-d-line dark:hover:ring-d-primary"
          >
            <p className="text-sm font-medium text-secondary">Free on GitHub, MIT licence</p>
            <h3 className="serif mt-2 text-xl font-bold">My Claude Code setup</h3>
            <p className="mt-2 leading-relaxed text-text-secondary dark:text-d-text-secondary">
              The four things that keep our agents on our rules: a rules file, skills for the jobs you repeat, hooks that
              can say no, and a review on every pull request.
            </p>
            <p className="mt-4 text-[15px] font-medium text-primary group-hover:underline dark:text-d-primary">
              Open the repo
            </p>
          </a>
          <Link
            to="/resources#ci-prompt"
            className="group rounded-xl bg-background p-6 ring-1 ring-line transition hover:ring-primary dark:bg-d-background dark:ring-d-line dark:hover:ring-d-primary"
          >
            <p className="text-sm font-medium text-text-secondary dark:text-d-text-secondary">Prompt</p>
            <h3 className="serif mt-2 text-xl font-bold">Find wasted CI minutes</h3>
            <p className="mt-2 leading-relaxed text-text-secondary dark:text-d-text-secondary">
              The audit prompt I ran when our agents pushed GitHub Actions to 46,000 minutes a month.
            </p>
            <p className="mt-4 text-[15px] font-medium text-primary group-hover:underline dark:text-d-primary">
              Copy the prompt
            </p>
          </Link>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="serif text-2xl font-bold tracking-tight md:text-[1.75rem]">14 years, newest first</h2>
          <Link to="/about" className="text-link text-[15px]">
            The full story
          </Link>
        </div>
        <div className="mt-8">
          <Timeline roles={roles.slice(0, 6)} compact />
        </div>
      </section>
    </div>
  );
}
