import { Mail } from "lucide-react";
import { email, socials } from "~/data/profile";

const link =
  "group inline-flex items-center gap-2 py-1.5 font-medium transition-colors hover:text-primary dark:hover:text-d-primary";
const label =
  "underline decoration-line decoration-2 underline-offset-4 transition-colors group-hover:decoration-primary dark:decoration-d-line dark:group-hover:decoration-d-primary";

export const SocialLinks = () => (
  <ul aria-label="Find me online" className="flex flex-wrap gap-x-6 gap-y-1">
    {socials.map((s) => {
      const icon = `url(/bricks/${s.label.toLowerCase()}.svg) center / contain no-repeat`;
      return (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
            <span aria-hidden className="h-4 w-4 bg-current" style={{ WebkitMask: icon, mask: icon }} />
            <span className={label}>{s.label}</span>
          </a>
        </li>
      );
    })}
    <li>
      <a href={`mailto:${email}`} className={link}>
        <Mail size={17} aria-hidden />
        <span className={label}>Email</span>
      </a>
    </li>
  </ul>
);

export default SocialLinks;
