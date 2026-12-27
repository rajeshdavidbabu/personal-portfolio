import { data, redirect, type ActionFunctionArgs } from "react-router";
import { isTheme } from "~/utils/theme-provider";
import { saveTheme } from "~/utils/theme.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  const theme = (await request.formData()).get("theme");
  if (!isTheme(theme)) return data({ success: false }, { status: 400 });

  return data({ success: true }, { headers: { "Set-Cookie": await saveTheme(theme) } });
};

export const loader = () => redirect("/");
