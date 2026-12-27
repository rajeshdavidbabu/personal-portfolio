import { data, redirect, type ActionFunctionArgs } from "react-router";
import { isTheme } from "~/utils/theme-provider";
import { getThemeSession } from "~/utils/theme.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  const theme = (await request.formData()).get("theme");
  if (!isTheme(theme)) return data({ success: false }, { status: 400 });

  const session = await getThemeSession(request);
  session.setTheme(theme);
  return data({ success: true }, { headers: { "Set-Cookie": await session.commit() } });
};

export const loader = () => redirect("/");
