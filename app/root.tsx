import type {
  LinksFunction,
  MetaFunction,
  LoaderFunction,
} from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
} from "@remix-run/react";
import clsx from "clsx";
import { Analytics } from "@vercel/analytics/react";

import type { Theme } from "~/utils/theme-provider";
import {
  NonFlashOfWrongThemeEls,
  ThemeProvider,
  useTheme,
} from "~/utils/theme-provider";
import { getThemeSession } from "./utils/theme.server";
import Header from "~/components/Header";
import Footer from "~/components/Footer";

import stylesheet from "~/styles/tailwind.css";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700&display=swap",
  },
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/png", sizes: "196x196", href: "/favicon.png" },
];

export const meta: MetaFunction = () => ({
  charset: "utf-8",
  title: "Rajesh David Babu",
  description:
    "Rajesh David Babu, co-founder and CTO of Billbrain. 14 years as a software engineer, now building with AI agents. Free resources for engineers.",
  "og:title": "Rajesh David Babu",
  "og:description":
    "Co-founder and CTO of Billbrain. 14 years as a software engineer, now building with AI agents.",
  "og:url": "https://www.rajeshdavidbabu.com",
  "og:image": "https://www.rajeshdavidbabu.com/og.jpg",
  "twitter:card": "summary_large_image",
  "twitter:image": "https://www.rajeshdavidbabu.com/og.jpg",
  viewport: "width=device-width,initial-scale=1",
});

export type LoaderData = {
  theme: Theme | null;
};

export const loader: LoaderFunction = async ({ request }) => {
  const themeSession = await getThemeSession(request);

  const data: LoaderData = {
    theme: themeSession.getTheme(),
  };

  return data;
};

function App() {
  const data = useLoaderData<LoaderData>();

  const [theme] = useTheme();

  return (
    <html lang="en" className={clsx(theme)}>
      <head>
        <Meta />
        <Links />
        <NonFlashOfWrongThemeEls ssrTheme={Boolean(data.theme)} />
      </head>
      <body className="bg-background text-text-primary dark:bg-d-background dark:text-d-text-primary">
        <Analytics />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="mx-auto box-border w-full max-w-5xl flex-1 px-6 pb-28">
            <Outlet />
          </main>
          <Footer />
        </div>
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}

export default function AppWithProviders() {
  const data = useLoaderData<LoaderData>();

  return (
    <ThemeProvider specifiedTheme={data.theme}>
      <App />
    </ThemeProvider>
  );
}
