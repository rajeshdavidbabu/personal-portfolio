import Logo from "./Logo";
import Nav from "./Nav";

export const Header = () => (
  <header className="sticky top-0 z-10 border-b border-line bg-background/85 backdrop-blur-md dark:border-d-line dark:bg-d-background/85">
    <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between px-6 py-4">
      <Logo />
      <Nav />
    </div>
  </header>
);

export default Header;
