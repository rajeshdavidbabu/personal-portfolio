import type { MetaFunction } from "@remix-run/node";
import { roles } from "~/data/profile";
import Timeline from "~/components/Timeline";

export const meta: MetaFunction = () => ({
  title: "About Rajesh David Babu",
});

export default function About() {
  return (
    <div className="pt-6 md:pt-14">
      <h1 className="serif text-[2.4rem] font-bold leading-tight tracking-tight md:text-5xl">About</h1>
      <div className="serif mt-8 max-w-[62ch] space-y-5 text-[1.12rem] leading-[1.85]">
        <p>
          I started writing software in 2012 in Coimbatore, my home city in India, building web apps for local
          restaurants. Since then I've worked in Bengaluru, London, Berlin and now Prague, at Accenture, Axel Springer,
          Oviva and traide AI, moving from engineer to staff engineer to head of engineering.
        </p>
        <p>
          Today I'm the co-founder and CTO of Billbrain. We're two people, and Claude Code agents write most of our code
          while we decide what gets built and what ships. I make short videos about how that works, the parts that go
          well and the parts that don't.
        </p>
        <p>
          Outside work I lift, and my faith matters to me.
        </p>
      </div>

      <h2 className="serif mt-20 text-2xl font-bold tracking-tight md:text-[1.75rem]">Where I've worked</h2>
      <div className="mt-8">
        <Timeline roles={roles} />
      </div>

      <h2 className="serif mt-20 text-2xl font-bold tracking-tight md:text-[1.75rem]">Get in touch</h2>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed">
        The quickest way to reach me is a message on{" "}
        <a href="https://www.linkedin.com/in/rajesh-babu-56270046/" target="_blank" rel="noopener noreferrer" className="text-link">
          LinkedIn
        </a>{" "}
        or{" "}
        <a href="https://www.instagram.com/rajtriesai/" target="_blank" rel="noopener noreferrer" className="text-link">
          Instagram
        </a>
        .
      </p>
    </div>
  );
}
