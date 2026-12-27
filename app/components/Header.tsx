import { NavLink } from "@remix-run/react";
import ThemeToggle from "./ThemeToggle";

const tab = ({ isActive }: { isActive: boolean }) => (isActive ? "selected navlink" : "navlink");

export const Header = () => (
  <header className="sticky top-0 z-20 border-b border-line bg-background/80 backdrop-blur-md dark:border-d-line dark:bg-d-background/80">
    <div className="mx-auto flex w-full max-w-[728px] items-center justify-between gap-3 px-6 py-2.5">
      <NavLink to="/" className="serif whitespace-nowrap text-[15px] font-bold tracking-tight sm:text-base">
        Rajesh David Babu
      </NavLink>
      <nav aria-label="Main" className="flex items-center">
        <NavLink to="/" end className={(s) => `${tab(s)} hidden sm:block`}>
          Home
        </NavLink>
        <NavLink to="/resources" prefetch="intent" className={tab}>
          Free resources
        </NavLink>
        <ThemeToggle />
      </nav>
    </div>
  </header>
);

export default Header;
