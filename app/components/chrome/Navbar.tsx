import { Command, Eye, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";

import { useCommandPalette } from "@/components/chrome/CommandPalette";
import { LangToggle } from "@/components/chrome/LangToggle";
import { ThemeToggle } from "@/components/chrome/ThemeToggle";
import { useCvModal } from "@/components/ui/CvModal";
import { Magnetic } from "@/components/ui/Magnetic";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cx } from "@/lib/cx";
import { useLang } from "@/lib/i18n";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t, lang } = useLang();
  const { openCvModal } = useCvModal();
  const { openPalette } = useCommandPalette();
  const menuRef = useFocusTrap<HTMLDivElement>(open, () => setOpen(false));

  const nav = [
    { to: "/", label: t(ui.nav.home), end: true },
    { to: "/projects", label: t(ui.nav.projects) },
    { to: "/career", label: t(ui.nav.career) },
    { to: "/certificates", label: t(ui.nav.certificates) },
    { to: "/contact", label: t(ui.nav.contact) },
  ];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:gap-3 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-5">
            <Magnetic strength={0.28}>
              <Link
                to="/"
                className="flex items-center gap-1 font-display text-xl font-black tracking-tight text-paper transition-opacity hover:opacity-80"
                aria-label={t(ui.chrome.home)}
              >
                <span>Dr</span>
                <span className="size-1 rounded-full bg-paper" aria-hidden="true" />
              </Link>
            </Magnetic>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cx(
                      "relative rounded-full px-4 py-3 text-sm transition-colors duration-200",
                      isActive ? "bg-paper text-ink" : "text-muted hover:text-paper",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute bottom-1.5 left-1/2 size-[3px] -translate-x-1/2 rounded-full bg-ink"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Compact Search trigger on mobile/tablet */}
            <button
              type="button"
              onClick={openPalette}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/80 text-muted transition-colors duration-200 hover:border-paper/45 hover:text-paper sm:size-11 lg:hidden"
              aria-label="Command Palette"
              title="Command Palette"
            >
              <Search className="size-4" aria-hidden="true" />
            </button>
            {/* Full Cmd+K pill on desktop */}
            <button
              type="button"
              onClick={openPalette}
              className="hidden min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:border-paper/45 hover:text-paper lg:inline-flex"
              aria-label="Command Palette (Ctrl+K)"
              title="Command Palette (Ctrl+K)"
            >
              <Command className="size-3.5" aria-hidden="true" />
              <span>K</span>
            </button>
            <button
              type="button"
              onClick={openCvModal}
              className="hidden min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-paper/5 px-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-200 hover:border-paper/50 hover:bg-paper hover:text-ink sm:inline-flex"
              aria-label={t(ui.chrome.viewCv)}
            >
              <Eye className="size-3.5" aria-hidden="true" />
              <span>CV</span>
            </button>
            <LangToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t(open ? ui.chrome.closeMenu : ui.chrome.openMenu)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-line sm:size-11 md:hidden"
            >
              {open ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t(ui.chrome.menuTitle)}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink/95 backdrop-blur-xl sm:top-[72px] md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto w-full max-w-6xl px-5 py-5 sm:px-6 sm:py-6">
            <ul>
              {nav.map((item, index) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cx(
                        "flex min-h-[60px] items-center justify-between border-b border-line py-3.5 transition-colors",
                        isActive ? "text-paper" : "text-muted hover:text-paper",
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3 font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                          {isActive && (
                            <span
                              className="size-2 rounded-full bg-paper"
                              aria-hidden="true"
                            />
                          )}
                          {item.label}
                        </span>
                        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                          0{index + 1}
                        </span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openCvModal();
                }}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-paper px-4 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-opacity hover:opacity-90"
              >
                <Eye className="size-4" aria-hidden="true" />
                <span>{t(ui.chrome.viewCv)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openPalette();
                }}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:border-paper/45"
              >
                <Search className="size-3.5" aria-hidden="true" />
                <span>
                  {lang === "id" ? "Cari Halaman & Proyek" : "Search Pages & Projects"}
                </span>
              </button>

              <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted hover:text-paper"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
