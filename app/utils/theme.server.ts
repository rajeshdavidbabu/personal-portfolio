import { createCookie } from "react-router";
import { isTheme, Theme } from "./theme-provider";

// Only "light" or "dark" goes in here and anything else is ignored, so it needs no signing.
const themeCookie = createCookie("theme", {
  secure: true,
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  httpOnly: true,
});

export const readTheme = async (request: Request): Promise<Theme> => {
  const value: unknown = await themeCookie.parse(request.headers.get("Cookie"));
  return isTheme(value) ? value : Theme.LIGHT;
};

export const saveTheme = (theme: Theme) => themeCookie.serialize(theme);
