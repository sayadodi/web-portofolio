import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Eye,
  FolderKanban,
  Globe,
  Home,
  Mail,
  Search,
  Share2,
  SunMoon,
  X,
} from "lucide-react";
import { useNavigate } from "react-router";

import { useCvModal } from "@/components/ui/CvModal";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { haptic } from "@/lib/haptics";
import { useLang } from "@/lib/i18n";
import { toggleTheme } from "@/lib/theme";

interface CommandPaletteContextValue {
  isOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  isOpen: false,
  openPalette: () => {},
  closePalette: () => {},
});

export function useCommandPalette() {
  return useContext(CommandPaletteContext);
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: typeof Home;
  run: () => void;
}

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const openPalette = useCallback(() => setIsOpen(true), []);
  const closePalette = useCallback(() => setIsOpen(false), []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  return (
    <CommandPaletteContext.Provider value={{ isOpen, openPalette, closePalette }}>
      {children}
      {isOpen && (
        <CommandPaletteModal onClose={closePalette} onToast={showToast} />
      )}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-[130] inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-500/40 bg-surface/95 px-4 py-2.5 font-mono text-xs text-paper shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0"
        >
          <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </CommandPaletteContext.Provider>
  );
}

function CommandPaletteModal({
  onClose,
  onToast,
}: {
  onClose: () => void;
  onToast: (message: string) => void;
}) {
  const { lang, toggleLang, t } = useLang();
  const { openCvModal } = useCvModal();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragY, setDragY] = useState(0);
  const dragStartYRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-focus on desktop; avoid popping the mobile keyboard immediately on bottom-sheet open
    if (!window.matchMedia("(hover: none), (pointer: coarse)").matches) {
      inputRef.current?.focus();
    }
  }, []);

  const handleSheetTouchStart = (event: React.TouchEvent) => {
    dragStartYRef.current = event.touches[0]?.clientY ?? null;
  };

  const handleSheetTouchMove = (event: React.TouchEvent) => {
    if (dragStartYRef.current === null) return;
    const delta = (event.touches[0]?.clientY ?? 0) - dragStartYRef.current;
    setDragY(delta > 0 ? Math.min(delta, 240) : 0);
  };

  const handleSheetTouchEnd = () => {
    if (dragY > 72) {
      haptic("snap");
      onClose();
    } else {
      setDragY(0);
    }
    dragStartYRef.current = null;
  };

  const go = useCallback(
    (path: string) => {
      haptic("tap");
      onClose();
      navigate(path);
    },
    [navigate, onClose],
  );

  const openExternal = useCallback(
    (href: string) => {
      haptic("tap");
      onClose();
      window.open(href, "_blank", "noopener,noreferrer");
    },
    [onClose],
  );

  const items = useMemo<CommandItem[]>(() => {
    const navGroup = lang === "id" ? "Navigasi" : "Navigation";
    const actionGroup = lang === "id" ? "Aksi Cepat" : "Quick Actions";
    const projectGroup = lang === "id" ? "Proyek Unggulan" : "Featured Projects";
    const linkGroup = lang === "id" ? "Tautan Langsung" : "Direct Links";

    const featured = projects.filter((p) => p.featured).slice(0, 3);

    return [
      {
        id: "nav-home",
        group: navGroup,
        label: lang === "id" ? "Beranda" : "Home",
        hint: "/",
        keywords: "home beranda start awal",
        icon: Home,
        run: () => go("/"),
      },
      {
        id: "nav-projects",
        group: navGroup,
        label: lang === "id" ? "Semua Proyek" : "All Projects",
        hint: "/projects",
        keywords: "projects proyek karya portfolio",
        icon: FolderKanban,
        run: () => go("/projects"),
      },
      {
        id: "nav-career",
        group: navGroup,
        label: lang === "id" ? "Karier & Pendidikan" : "Career & Education",
        hint: "/career",
        keywords: "career karier pengalaman kerja pendidikan bps unuja",
        icon: Briefcase,
        run: () => go("/career"),
      },
      {
        id: "nav-certs",
        group: navGroup,
        label: lang === "id" ? "Publikasi, HAKI & Sertifikat" : "Publications, IP & Certificates",
        hint: "/certificates",
        keywords: "certificates sertifikat jurnal haki bnsp restia",
        icon: Award,
        run: () => go("/certificates"),
      },
      {
        id: "nav-contact",
        group: navGroup,
        label: lang === "id" ? "Kontak" : "Contact",
        hint: "/contact",
        keywords: "contact kontak email whatsapp linkedin github",
        icon: Mail,
        run: () => go("/contact"),
      },
      {
        id: "act-cv",
        group: actionGroup,
        label: lang === "id" ? "Lihat & Unduh CV Resmi" : "View & Download Official CV",
        hint: "PDF",
        keywords: "cv resume pdf download unduh",
        icon: Eye,
        run: () => {
          onClose();
          openCvModal();
        },
      },
      {
        id: "act-share",
        group: actionGroup,
        label: lang === "id" ? "Bagikan Portofolio" : "Share Portfolio",
        hint: "Share",
        keywords: "share bagikan link url kirim",
        icon: Share2,
        run: async () => {
          haptic("tap");
          onClose();
          const shareData = {
            title: `${site.name} — Portofolio`,
            text: lang === "id" ? site.tagline.id : site.tagline.en,
            url: site.siteUrl,
          };
          if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
            try {
              await navigator.share(shareData);
              return;
            } catch {
              // Fall back to clipboard copy if user dismissed or unavailable
            }
          }
          navigator.clipboard?.writeText(site.siteUrl).catch(() => {});
          onToast(
            lang === "id"
              ? "Tautan portofolio disalin!"
              : "Portfolio link copied!",
          );
        },
      },
      {
        id: "act-copy-email",
        group: actionGroup,
        label:
          lang === "id"
            ? `Salin Email (${site.email})`
            : `Copy Email (${site.email})`,
        hint: "Copy",
        keywords: "copy salin email dwidr07",
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(site.email).catch(() => {});
          onClose();
          onToast(
            lang === "id"
              ? `Email disalin: ${site.email}`
              : `Email copied: ${site.email}`,
          );
        },
      },
      {
        id: "act-theme",
        group: actionGroup,
        label: lang === "id" ? "Ganti Tema (Gelap / Terang)" : "Toggle Theme (Dark / Light)",
        hint: "Theme",
        keywords: "theme tema dark light gelap terang",
        icon: SunMoon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-lang",
        group: actionGroup,
        label: lang === "id" ? "Switch Language to English" : "Ganti Bahasa ke Indonesia",
        hint: lang === "id" ? "EN" : "ID",
        keywords: "language bahasa indonesia english id en",
        icon: Globe,
        run: () => {
          toggleLang();
          onClose();
        },
      },
      ...featured.map((project) => ({
        id: `proj-${project.slug}`,
        group: projectGroup,
        label: t(project.title),
        hint: project.year,
        keywords: `${project.title.id} ${project.title.en} ${project.stack.join(" ")}`,
        icon: ArrowUpRight,
        run: () => go(`/projects/${project.slug}`),
      })),
      {
        id: "link-wa",
        group: linkGroup,
        label: "WhatsApp",
        hint: site.phone,
        keywords: "whatsapp wa chat",
        icon: ArrowUpRight,
        run: () => openExternal(site.whatsappUrl),
      },
      {
        id: "link-li",
        group: linkGroup,
        label: "LinkedIn",
        hint: "dodi-dwi-riskianto",
        keywords: "linkedin profil profile",
        icon: ArrowUpRight,
        run: () => openExternal(site.linkedinUrl),
      },
      {
        id: "link-gh",
        group: linkGroup,
        label: "GitHub",
        hint: "@sayadodi",
        keywords: "github git code repo",
        icon: ArrowUpRight,
        run: () => openExternal(site.githubUrl),
      },
    ];
  }, [go, lang, onClose, onToast, openCvModal, openExternal, t, toggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
      return;
    }
    if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].run();
    }
  };

  // Group filtered items while preserving flat index for keyboard highlight
  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center sm:items-start sm:px-4 sm:pt-[15vh]"
      onKeyDown={handleKeyDown}
    >
      <div
        className="fixed inset-0 bg-ink/80 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === "id" ? "Navigasi Cepat" : "Command Palette"}
        className="sheet-enter relative flex max-h-[84dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-b-0 border-line bg-surface shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] sm:max-h-[72vh] sm:rounded-2xl sm:border-b"
        style={{
          transform: dragY > 0 ? `translateY(${dragY}px)` : undefined,
          transition: dragStartYRef.current === null ? "transform 220ms ease-out" : "none",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        {/* Mobile swipe-to-dismiss grab handle */}
        <div
          onTouchStart={handleSheetTouchStart}
          onTouchMove={handleSheetTouchMove}
          onTouchEnd={handleSheetTouchEnd}
          className="flex cursor-grab items-center justify-center pt-2.5 pb-1 sm:hidden"
          aria-hidden="true"
        >
          <span className="h-1.5 w-10 rounded-full bg-line" />
        </div>

        {/* Search header */}
        <div
          onTouchStart={handleSheetTouchStart}
          onTouchMove={handleSheetTouchMove}
          onTouchEnd={handleSheetTouchEnd}
          className="flex items-center gap-3 border-b border-line px-4 py-3 sm:py-3.5"
        >
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              lang === "id"
                ? "Cari halaman, proyek, atau aksi cepat..."
                : "Search pages, projects, or quick actions..."
            }
            className="w-full bg-transparent text-sm text-paper placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === "id" ? "Tutup pencarian" : "Close command palette"}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-paper/40 hover:text-paper"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Result list */}
        <div className="subtle-scroll flex-1 overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs text-muted">
              {lang === "id"
                ? `Tidak ada hasil untuk "${query}".`
                : `No results found for "${query}".`}
            </p>
          ) : (
            grouped.map(([groupName, entries]) => (
              <div key={groupName} className="mb-2 last:mb-0">
                <p className="px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted">
                  {groupName}
                </p>
                <ul>
                  {entries.map(({ item, flatIndex }) => {
                    const Icon = item.icon;
                    const active = flatIndex === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.run}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            active
                              ? "bg-paper text-ink"
                              : "text-paper/90 hover:bg-elevated"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <Icon
                              className={`size-4 shrink-0 ${active ? "text-ink" : "text-muted"}`}
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span
                              className={`shrink-0 font-mono text-[0.68rem] uppercase tracking-wider ${
                                active ? "text-ink/75" : "text-muted"
                              }`}
                            >
                              {item.hint}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="hidden items-center justify-between border-t border-line bg-elevated/45 px-4 py-2 font-mono text-[0.65rem] text-muted sm:flex">
          <div className="flex items-center gap-3">
            <span>↑↓ {lang === "id" ? "pilih" : "navigate"}</span>
            <span>↵ {lang === "id" ? "buka" : "open"}</span>
            <span>ESC {lang === "id" ? "tutup" : "close"}</span>
          </div>
          <span>CTRL + K</span>
        </div>
      </div>
    </div>
  );
}
