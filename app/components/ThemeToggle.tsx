import { Moon, Sun } from "lucide-react";
import { Theme, useTheme } from "~/utils/theme-provider";

export const ThemeToggle = () => {
  const [, setTheme] = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme((t) => (t === Theme.LIGHT ? Theme.DARK : Theme.LIGHT))}
      aria-label="Switch between light and dark"
      className="-mr-2 cursor-pointer p-2 text-text-secondary transition-colors hover:text-text-primary dark:text-d-text-secondary dark:hover:text-d-text-primary"
    >
      <Sun size={17} className="hidden dark:block" />
      <Moon size={17} className="dark:hidden" />
    </button>
  );
};

export default ThemeToggle;
