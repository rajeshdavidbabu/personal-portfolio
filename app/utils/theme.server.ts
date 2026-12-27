import { createCookieSessionStorage } from "react-router";
import { isTheme, Theme } from "./theme-provider";

const secret = process.env.SESSION_SECRET;
if (!secret && process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");

const storage = createCookieSessionStorage({
  cookie: {
    name: "site_theme",
    secure: true,
    secrets: [secret ?? "dev-only"],
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
  },
});

export const getThemeSession = async (request: Request) => {
  const session = await storage.getSession(request.headers.get("Cookie"));
  return {
    getTheme: (): Theme => {
      const value: unknown = session.get("theme");
      return isTheme(value) ? value : Theme.LIGHT;
    },
    setTheme: (theme: Theme) => session.set("theme", theme),
    commit: () => storage.commitSession(session),
  };
};
