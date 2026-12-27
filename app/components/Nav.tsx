import { NavLink, useLocation } from "@remix-run/react";
import ThemeToggle from "./ThemeToggle";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "selected navlink" : "navlink";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/resources", label: "Free resources" },
];

const NavLinks = () => (
  <>
    {links.map((l) => (
      <NavLink key={l.to} to={l.to} end={l.end} prefetch="render" className={linkClass}>
        {l.label}
      </NavLink>
    ))}
  </>
);

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setIsOpen(false), [location.pathname]);

  return (
    <>
      <nav className="flex items-center justify-end gap-1" aria-label="Main">
        <div className="hidden items-center md:flex">
          <NavLinks />
        </div>
        <ThemeToggle />
        <button
          className="ml-1 rounded-md p-2 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {isOpen && (
        <div className="flex basis-full flex-col pt-3 md:hidden">
          <NavLinks />
        </div>
      )}
    </>
  );
};

export default Nav;
