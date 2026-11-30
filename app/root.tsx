import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import { CommandPaletteProvider } from "@/components/chrome/CommandPalette";
import { Cursor } from "@/components/chrome/Cursor";
import { DotGrid } from "@/components/chrome/DotGrid";
import { Footer } from "@/components/chrome/Footer";
import { MobileDock } from "@/components/chrome/MobileDock";
import { Navbar } from "@/components/chrome/Navbar";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { CvModalProvider } from "@/components/ui/CvModal";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { currentLang, LangProvider, useLang } from "@/lib/i18n";
import { buildPageMeta } from "@/lib/meta";
import { themeScript } from "@/lib/theme";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg?v=dr", type: "image/svg+xml" },
  { rel: "alternate icon", href: "/favicon.ico?v=dr" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=dr" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
];

export const meta: Route.MetaFunction = () =>
  buildPageMeta({
    title: `${site.name} — ${site.role.id}`,
    description: site.tagline.id,
    path: "/",
  });

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#08080a" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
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

const CHUNK_RELOAD_KEY = "rr_chunk_reload_once";

function isStaleChunkError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "";
  return (
    message.includes("Failed to fetch dynamically imported module") ||
    message.includes("Importing a module script failed") ||
    message.includes("error loading dynamically imported module") ||
    message.includes("Loading chunk")
  );
}

function recoverFromStaleChunk(): void {
  if (typeof window === "undefined") return;
  try {
    const key = `${CHUNK_RELOAD_KEY}:${window.location.pathname}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      window.location.reload();
    }
  } catch {
    window.location.reload();
  }
}

export default function App() {
  useEffect(() => {
    const onPreloadError = () => recoverFromStaleChunk();
    window.addEventListener("vite:preloadError", onPreloadError);
    return () => window.removeEventListener("vite:preloadError", onPreloadError);
  }, []);

  return (
    <LangProvider>
      <CvModalProvider>
        <CommandPaletteProvider>
          <Shell />
        </CommandPaletteProvider>
      </CvModalProvider>
    </LangProvider>
  );
}

function Shell() {
  const { t } = useLang();
  const location = useLocation();

  return (
    <>
      <DotGrid />
      <ScrollProgress />
      <Cursor />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[120] focus:rounded-md focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          {t(ui.chrome.skipToContent)}
        </a>
        <Navbar />
        <main id="main" key={location.pathname} className="route-enter flex-1">
          <Outlet />
        </main>
        <Footer />
        <MobileDock />
      </div>
    </>
  );
}

export function HydrateFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-ink">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
        Loading…
      </p>
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  useEffect(() => {
    if (isStaleChunkError(error)) {
      recoverFromStaleChunk();
    }
  }, [error]);

  const lang = currentLang();
  let title = ui.error.title[lang];
  let details = ui.error.details[lang];

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "404" : `Error ${error.status}`;
    details =
      error.status === 404
        ? lang === "id"
          ? "Halaman yang kamu cari tidak ada."
          : "The page you are looking for does not exist."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{title}</p>
      <p className="max-w-md text-muted">{details}</p>
      <Link
        to="/"
        className="mt-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink"
      >
        {ui.error.backHome[lang]}
      </Link>
    </div>
  );
}
