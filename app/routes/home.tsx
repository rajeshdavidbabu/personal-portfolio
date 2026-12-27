import { cities, email, roles } from "~/data/profile";
import BrickPile from "~/components/BrickPile";
import SocialLinks from "~/components/SocialLinks";
import Timeline from "~/components/Timeline";
import { pageMeta } from "~/utils/meta";

export const meta = () =>
  pageMeta(
    "Rajesh David Babu, software engineer",
    "Co-founder and CTO of Billbrain. 14 years as a software engineer, now building with AI agents. Open to consulting.",
    "/"
  );

export default function Index() {
  return (
    <>
      <h1 className="serif text-[1.75rem] font-bold leading-tight tracking-tight">Hi, I'm Raj.</h1>
      <p className="mt-3 text-[17px] leading-relaxed">
        I've been a software engineer for 14 years, mostly in London, Berlin and Prague. Today I'm co-founder and CTO of{" "}
        <a href="https://billbrain.se/en/" target="_blank" rel="noopener noreferrer" className="text-link">
          Billbrain
        </a>
        , where two of us build the product with a team of AI agents.
      </p>

      <div className="mt-6">
        <SocialLinks />
      </div>

      <div className="mt-6">
        <BrickPile />
      </div>

      <dl className="mt-12 space-y-6">
        {cities.map((c) => (
          <div key={c.name} className="grid gap-x-5 gap-y-1 sm:grid-cols-[104px_1fr]">
            <dt className="serif text-[17px] font-bold leading-relaxed">{c.name}</dt>
            <dd className="leading-relaxed">{c.story}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-16">
        <h2 className="serif text-xl font-bold tracking-tight">Bring AI into your engineering team</h2>
        <p className="mt-4 leading-relaxed">
          I'm open to consulting. I help software companies start using AI agents in their daily work: setting them up on
          your codebase, giving them your rules, and keeping a review on everything they ship. Tell me what your team
          builds and where you're stuck.
        </p>
        <p className="mt-5">
          <a href={`mailto:${email}`} className="text-link text-[17px]">
            {email}
          </a>
        </p>
      </section>

      <section className="mt-20">
        <h2 className="serif text-xl font-bold tracking-tight">14 years, newest first</h2>
        <div className="mt-8">
          <Timeline roles={roles} />
        </div>
      </section>
    </>
  );
}
