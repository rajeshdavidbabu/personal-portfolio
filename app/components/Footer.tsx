import { socials } from "~/data/profile";

export const Footer = () => (
  <footer className="border-t border-line dark:border-d-line">
    <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-text-secondary dark:text-d-text-secondary">
      <span>&copy; {new Date().getFullYear()} Rajesh David Babu, Prague</span>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-text-primary dark:hover:text-d-text-primary">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
