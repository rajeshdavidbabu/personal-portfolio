import type { Role } from "~/data/profile";

// The career as a git log: one commit per role, newest on top, the current role marked as HEAD.
export const Timeline = ({ roles, compact = false }: { roles: Role[]; compact?: boolean }) => (
  <ol className="relative">
    <span
      aria-hidden
      className="timeline-line absolute bottom-3 left-[7px] top-3 w-[2px] origin-top rounded-full bg-line dark:bg-d-line md:left-[163px]"
    />
    {roles.map((r) => (
      <li key={r.company + r.years} className={`relative grid grid-cols-[16px_1fr] gap-x-5 md:grid-cols-[136px_16px_1fr] ${compact ? "pb-6" : "pb-9"} last:pb-0`}>
        <span className="hidden pt-[3px] text-right text-sm tabular-nums text-text-secondary dark:text-d-text-secondary md:block">
          {r.years}
        </span>
        <span aria-hidden className="relative flex justify-center pt-[5px]">
          <span
            className={`h-4 w-4 rounded-full border-[3px] ${
              r.current
                ? "border-secondary bg-secondary/20"
                : "border-primary bg-background dark:border-d-primary dark:bg-d-background"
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
              <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-xs font-semibold text-secondary">HEAD</span>
            )}
          </p>
          <p className="mt-0.5 text-sm text-text-secondary dark:text-d-text-secondary">
            <span className="md:hidden">{r.years}, </span>
            {r.place}
          </p>
          {!compact && (
            <>
              <p className="mt-2 max-w-[60ch] leading-relaxed">{r.note}</p>
              {r.steps?.map((s) => (
                <p key={s} className="mt-1.5 text-sm text-text-secondary dark:text-d-text-secondary">
                  Joined as {s}
                </p>
              ))}
            </>
          )}
        </div>
      </li>
    ))}
  </ol>
);

export default Timeline;
