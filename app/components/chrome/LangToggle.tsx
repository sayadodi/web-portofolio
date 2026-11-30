import { LANGS, useLang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { cx } from "@/lib/cx";

/**
 * Two-segment language switch. Both options are always visible so the current
 * language is never ambiguous.
 */
export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t(ui.chrome.toggleLang)}
      className={cx(
        "flex h-10 items-center gap-0.5 rounded-full border border-line p-1 sm:h-11 sm:gap-1",
        className,
      )}
    >
      {LANGS.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
            className={cx(
              "min-h-7 cursor-pointer rounded-full px-2.5 font-mono text-[0.65rem] uppercase leading-none tracking-[0.12em] transition-colors duration-200 sm:min-h-8 sm:px-3 sm:text-[0.7rem] sm:tracking-[0.14em]",
              active
                ? "bg-paper text-ink"
                : "text-muted hover:text-paper",
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
