import type { ReactNode } from "react";
import { Link } from "@remix-run/react";

export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-16">
    <h2 className="text-[15px] font-medium">{title}</h2>
    <div className="mt-5">{children}</div>
  </section>
);

// One line of a list: a title, a quiet note under it, and an optional year on the right.
export const Row = ({ title, note, aside, to }: { title: string; note?: string; aside?: string; to?: string }) => {
  const inner = (
    <>
      <span className="flex items-baseline justify-between gap-6">
        <span className={to ? "underline decoration-line decoration-1 underline-offset-4 transition-colors group-hover:decoration-primary dark:decoration-d-line dark:group-hover:decoration-d-primary" : ""}>
          {title}
        </span>
        {aside && <span className="shrink-0 tabular-nums text-text-secondary dark:text-d-text-secondary">{aside}</span>}
      </span>
      {note && <span className="mt-0.5 block text-text-secondary dark:text-d-text-secondary">{note}</span>}
    </>
  );
  if (!to) return <li>{inner}</li>;
  return (
    <li>
      {to.startsWith("/") ? (
        <Link to={to} className="group block">{inner}</Link>
      ) : (
        <a href={to} target="_blank" rel="noopener noreferrer" className="group block">{inner}</a>
      )}
    </li>
  );
};
