import type { Role } from "~/data/profile";

// The career as a git log: one commit per role, newest on top, the current role marked as HEAD.
export const Timeline = ({ roles }: { roles: Role[] }) => (
  <ol>
    {roles.map((r, i) => (
      <li key={r.company} className="group relative grid grid-cols-[16px_1fr] gap-x-5 pb-7 last:pb-0 sm:grid-cols-[104px_16px_1fr]">
        <span className="hidden pt-[3px] text-right text-sm tabular-nums text-text-secondary dark:text-d-text-secondary sm:block">
          {r.years}
        </span>
        <span aria-hidden className="relative flex justify-center pt-[5px]">
          {i < roles.length - 1 && (
            <span className="absolute -bottom-[33px] top-[13px] w-[2px] bg-line dark:bg-d-line" />
          )}
          <span
            className={`relative h-4 w-4 rounded-full border-[3px] bg-background dark:bg-d-background ${
              r.current ? "border-secondary" : "border-primary dark:border-d-primary"
            }`}
          />
        </span>
        <div className="min-w-0">
          <p className="flex flex-wrap items-baseline gap-x-2 text-[17px] font-semibold leading-snug">
            <span>{r.title}</span>
            <span className="font-normal text-text-secondary dark:text-d-text-secondary">at</span>
            {r.href ? (
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="text-link">
                {r.company}
              </a>
            ) : (
              <span>{r.company}</span>
            )}
            {r.current && (
              <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-xs font-semibold text-[#177a42] dark:bg-secondary/20 dark:text-[#4fd08a]">
                HEAD
              </span>
            )}
          </p>
          <p className="mt-0.5 text-sm text-text-secondary dark:text-d-text-secondary">
            <span className="sm:hidden">{r.years}, </span>
            {r.place}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

export default Timeline;
