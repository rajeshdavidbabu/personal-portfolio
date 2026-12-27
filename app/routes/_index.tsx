import type { MetaFunction } from "@remix-run/node";
import { openSource, roles, socials } from "~/data/profile";
import BrickPile from "~/components/BrickPile";
import ThemeToggle from "~/components/ThemeToggle";
import { Row, Section } from "~/components/Rows";

export const meta: MetaFunction = () => ({
  title: "Rajesh David Babu, software engineer",
});

export default function Index() {
  return (
    <>
      <header className="flex items-start justify-between gap-6">
        <div>
          <h1 className="serif text-xl font-bold tracking-tight">Rajesh David Babu</h1>
          <p className="mt-1 text-text-secondary dark:text-d-text-secondary">
            Software engineer, co-founder and CTO of Billbrain
          </p>
        </div>
        <ThemeToggle />
      </header>

      <div className="mt-10">
        <BrickPile />
      </div>

      <Section title="Today">
        <p>
          I build{" "}
          <a href="https://billbrain.se/en/" target="_blank" rel="noopener noreferrer" className="text-link">
            Billbrain
          </a>{" "}
          with my co-founder and a team of AI agents. It checks every invoice line against your contracts and price
          lists before anyone approves it.
        </p>
        <p className="mt-4 text-text-secondary dark:text-d-text-secondary">
          Claude Code picks up our issues, writes the code and opens the pull requests. In December it merged 470 of
          them. I post short videos about how that works, without the hype.
        </p>
      </Section>

      <Section title="Free resources">
        <ul className="space-y-5">
          <Row
            title="My Claude Code setup"
            note="A rules file, skills, hooks that can say no, and a review on every pull request."
            to="/resources"
          />
          <Row
            title="Find wasted CI minutes"
            note="The prompt I use to audit GitHub Actions. Paste it into Claude Code or Codex."
            to="/resources#ci-prompt"
          />
          {openSource.map((p) => (
            <Row key={p.name} title={p.name} note={p.note} to={p.href} />
          ))}
        </ul>
      </Section>

      <Section title="Work">
        <ul className="space-y-5">
          {roles.map((r) => (
            <Row key={r.company} title={r.company} note={`${r.title}, ${r.place}`} aside={r.years} to={r.href} />
          ))}
        </ul>
      </Section>

      <Section title="Elsewhere">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {socials.map((s) => (
            <Row key={s.label} title={s.label} to={s.href} />
          ))}
        </ul>
      </Section>
    </>
  );
}
