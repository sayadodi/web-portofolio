import { Award, Briefcase, FolderKanban, Home, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";

import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";
import { haptic } from "@/lib/haptics";
import { useLang } from "@/lib/i18n";

/**
 * Floating iOS-style frosted-glass thumb-zone dock for mobile screens (< md):
 * - Expanding active pill + crisp 44px touch targets
 * - Smart auto-hide on fast scroll-down, instant reveal on scroll-up or route change
 * - Subtle tactile haptic vibration on supported phones
 */
export function MobileDock() {
  const { t } = useLang();
  const location = useLocation();
  const [visible, setVisible] = useState(true);
  const lastYRef = useRef(0);

  const items = [
    { to: "/", label: t(ui.nav.home), icon: Home, end: true },
    { to: "/projects", label: t(ui.nav.projects), icon: FolderKanban },
    { to: "/career", label: t(ui.nav.career), icon: Briefcase },
    { to: "/certificates", label: t(ui.nav.certificates), icon: Award },
    { to: "/contact", label: t(ui.nav.contact), icon: Mail },
  ];

  useEffect(() => {
    setVisible(true);
    lastYRef.current = window.scrollY;
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastYRef.current;
        const nearBottom =
          window.innerHeight + y >= document.documentElement.scrollHeight - 120;

        if (y < 72 || nearBottom || delta < -6) {
          setVisible(true);
        } else if (delta > 12 && y > 140) {
          setVisible(false);
        }

        lastYRef.current = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3.5 z-40 px-3 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <nav
        aria-label="Mobile quick navigation"
        className={cx(
          "pointer-events-auto mx-auto flex w-fit max-w-full items-center gap-1 rounded-full border border-line/90 bg-surface/85 p-1.5 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-all duration-300 ease-[var(--ease-out-expo)]",
          visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0",
        )}
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => haptic("tap")}
              aria-label={item.label}
              className={({ isActive }) =>
                cx(
                  "flex h-10 items-center justify-center rounded-full transition-all duration-300 ease-[var(--ease-out-expo)]",
                  isActive
                    ? "gap-1.5 bg-paper px-3.5 text-ink shadow-sm"
                    : "w-10 text-muted hover:text-paper",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                  {isActive && (
                    <span className="whitespace-nowrap font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em]">
                      {item.label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
