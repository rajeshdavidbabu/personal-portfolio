import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
  type LinksFunction,
  type LoaderFunctionArgs,
} from "react-router";
import { Analytics } from "@vercel/analytics/react";
import Footer from "~/components/Footer";
import Header from "~/components/Header";
import KoiPond from "~/components/KoiPond";
import { Theme, ThemeProvider, useTheme } from "~/utils/theme-provider";
import { readTheme } from "~/utils/theme.server";
import stylesheet from "~/styles/tailwind.css?url";
import type { Route } from "./+types/root";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@400;700&display=swap",
  },
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon.png" },
  { rel: "icon", type: "image/svg+xml", sizes: "any", href: "/favicon.svg" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export const loader = async ({ request }: LoaderFunctionArgs) => ({
  theme: await readTheme(request),
});

const Document = ({ children }: { children: ReactNode }) => {
  const [theme] = useTheme();
  return (
    <html lang="en" className={theme}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="color-scheme" content={theme} />
        <Meta />
        <Links />
      </head>
      <body className="bg-background text-text-primary dark:bg-d-background dark:text-d-text-primary">
        <Analytics />
        <KoiPond />
        <Header />
        <main className="relative z-10 mx-auto w-full max-w-[728px] px-6 pb-24 pt-12 text-[15px] leading-[1.65] md:pt-16">
          {children}
        </main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
};

export const Layout = ({ children }: { children: ReactNode }) => (
  <ThemeProvider initialTheme={useRouteLoaderData<typeof loader>("root")?.theme ?? Theme.LIGHT}>
    <Document>{children}</Document>
  </ThemeProvider>
);

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <>
      <title>{missing ? "Page not found" : "Something went wrong"}</title>
      <h1 className="serif text-[1.75rem] font-bold leading-tight tracking-tight">
        {missing ? "This page doesn't exist" : "This page didn't load"}
      </h1>
      <p className="mt-3 text-[17px] leading-relaxed">
        {missing ? "It may have moved. " : "Reload it, or "}
        <Link to="/" className="text-link">
          {missing ? "Go to the home page" : "go to the home page"}
        </Link>
        .
      </p>
    </>
  );
}
