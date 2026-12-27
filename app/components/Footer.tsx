import { email, socials } from "~/data/profile";

export const Footer = () => (
  <footer className="relative z-10 mx-auto w-full max-w-[728px] px-6 pb-14">
    <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 text-sm text-text-secondary dark:border-d-line dark:text-d-text-secondary">
      {[...socials, { label: "Email", href: `mailto:${email}` }].map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="transition-colors hover:text-text-primary dark:hover:text-d-text-primary"
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  </footer>
);

export default Footer;
