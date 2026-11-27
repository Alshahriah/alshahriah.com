import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
  { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-dvh bg-[#F4EFE6] text-[#181615] font-sans antialiased grid place-items-center p-4">
      <section className="w-full max-w-[480px] bg-[#FFFDF9] border border-[#181615]/10 rounded-[24px] p-6 sm:p-8 flex flex-col gap-4">
        <span className="w-fit text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-[#FCE8E1] text-[#A84326]">
          {message}
        </span>
        <h1 className="text-2xl font-medium tracking-tight">{details}</h1>
        {stack && (
          <pre className="w-full p-3 rounded-[12px] bg-[#F4EFE6] text-[11px] overflow-x-auto">
            <code>{stack}</code>
          </pre>
        )}
        <Link
          to="/"
          className="w-fit inline-flex items-center h-9 px-4 rounded-full bg-[#1E40FF] text-white text-xs font-medium hover:bg-[#1631CC] transition-colors"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
