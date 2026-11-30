import { useEffect, useRef, useState } from "react";
import { Clock, MapPin, Terminal as TerminalIcon } from "lucide-react";
import { useNavigate } from "react-router";

import { Container } from "@/components/ui/Container";
import { useCvModal } from "@/components/ui/CvModal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { about } from "@/content/about";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { haptic } from "@/lib/haptics";
import { useLang } from "@/lib/i18n";

interface TerminalLine {
  id: number;
  kind: "cmd" | "out" | "accent";
  text: string;
}

const QUICK_COMMANDS = ["whoami", "skills", "projects", "cv", "contact", "clear"] as const;

export function AboutBento() {
  const { t, lang } = useLang();
  const { openCvModal } = useCvModal();
  const navigate = useNavigate();

  // Live local time in Probolinggo (Asia/Jakarta, WIB) — hydrated safely in effect.
  const [wibTime, setWibTime] = useState("--:--:--");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
        .format(new Date())
        .replace(/\./g, ":");

    setWibTime(format());
    const timer = window.setInterval(() => setWibTime(format()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Interactive mini-terminal state
  const [input, setInput] = useState("");
  const nextIdRef = useRef(10);
  const outputRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, kind: "cmd", text: "whoami" },
    {
      id: 2,
      kind: "accent",
      text: "Dodi Dwi Riskianto — S1 Teknik Informatika (IPK 3.93)",
    },
    {
      id: 3,
      kind: "out",
      text: "Probolinggo, ID · Web & Mobile, Data, IT Support, Multimedia",
    },
  ]);

  useEffect(() => {
    const box = outputRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    haptic("tap");

    if (cmd === "clear" || cmd === "cls") {
      setLines([
        {
          id: nextIdRef.current++,
          kind: "out",
          text:
            lang === "id"
              ? "Terminal dibersihkan. Ketik 'help' atau klik tombol di bawah."
              : "Terminal cleared. Type 'help' or click a command below.",
        },
      ]);
      setInput("");
      return;
    }

    const appended: TerminalLine[] = [{ id: nextIdRef.current++, kind: "cmd", text: cmd }];

    if (cmd === "help") {
      appended.push({
        id: nextIdRef.current++,
        kind: "out",
        text: "whoami · skills · projects · certs · cv · contact · clear",
      });
    } else if (cmd === "whoami") {
      appended.push(
        {
          id: nextIdRef.current++,
          kind: "accent",
          text: "Dodi Dwi Riskianto — S1 Teknik Informatika (IPK 3.93/4.00)",
        },
        {
          id: nextIdRef.current++,
          kind: "out",
          text:
            lang === "id"
              ? "Fokus: Aplikasi Web & Mobile, Pengolahan Data, IT Support, Multimedia."
              : "Focus: Web & Mobile Apps, Data Processing, IT Support, Multimedia.",
        },
      );
    } else if (cmd === "skills") {
      appended.push(
        {
          id: nextIdRef.current++,
          kind: "out",
          text: "IT   : Python, Laravel, Flutter, MySQL, Tailwind, Excel, IT Support",
        },
        {
          id: nextIdRef.current++,
          kind: "out",
          text: "Media: Premiere Pro, After Effects, Photoshop, Lightroom, Video/Foto",
        },
      );
    } else if (cmd === "projects") {
      appended.push(
        {
          id: nextIdRef.current++,
          kind: "accent",
          text: `[${projects.length} proyek] Unggulan:`,
        },
        {
          id: nextIdRef.current++,
          kind: "out",
          text: "1. MBG DataReader — posyandu-alastengah.my.id (Laravel + MySQL)",
        },
        {
          id: nextIdRef.current++,
          kind: "out",
          text: "2. Glucova — glucova.my.id (Python + XGBoost ML)",
        },
        {
          id: nextIdRef.current++,
          kind: "out",
          text: "3. Video Profil PMB UNUJA 2026 (Drone Aerial & Premiere Pro)",
        },
      );
    } else if (cmd === "certs" || cmd === "certificates") {
      appended.push(
        {
          id: nextIdRef.current++,
          kind: "accent",
          text: "BNSP KKNI Lv. II RPL · HAKI Kemenkumham RI · 3 Jurnal RESTIA",
        },
        {
          id: nextIdRef.current++,
          kind: "out",
          text: "Kampus Mengajar 7 · LKS Jatim · Bimtek Budaya Industri & K3",
        },
      );
    } else if (cmd === "cv") {
      appended.push({
        id: nextIdRef.current++,
        kind: "accent",
        text:
          lang === "id"
            ? "Membuka pratinjau CV resmi..."
            : "Opening official CV preview...",
      });
      openCvModal();
    } else if (cmd === "contact") {
      appended.push(
        { id: nextIdRef.current++, kind: "out", text: `Email   : ${site.email}` },
        { id: nextIdRef.current++, kind: "out", text: `WhatsApp: ${site.phone}` },
        {
          id: nextIdRef.current++,
          kind: "accent",
          text:
            lang === "id"
              ? "Mengarahkan ke halaman Kontak..."
              : "Navigating to Contact page...",
        },
      );
      window.setTimeout(() => navigate("/contact"), 450);
    } else {
      appended.push({
        id: nextIdRef.current++,
        kind: "out",
        text:
          lang === "id"
            ? `Perintah '${cmd}' tidak dikenal. Ketik 'help' untuk daftar perintah.`
            : `Unknown command '${cmd}'. Type 'help' for available commands.`,
      });
    }

    setLines((prev) => [...prev.slice(-14), ...appended]);
    setInput("");
  };

  const metrics = [
    {
      value: "3.93",
      label: { id: "IPK S1 TI", en: "GPA B.Sc." },
      sub: { id: "Universitas Nurul Jadid", en: "Nurul Jadid Univ." },
    },
    {
      value: String(projects.length),
      label: { id: "Proyek", en: "Projects" },
      sub: { id: "Web, ML & Multimedia", en: "Web, ML & Media" },
    },
    {
      value: "3",
      label: { id: "Jurnal Ilmiah", en: "Journal Papers" },
      sub: { id: "RESTIA · 2 Penulis Utama", en: "RESTIA · 2 First Author" },
    },
    {
      value: "BNSP",
      label: { id: "Tersertifikasi", en: "Certified" },
      sub: { id: "KKNI Lv. II RPL & HAKI", en: "KKNI Lv. II & IP" },
    },
  ];

  return (
    <section id="tentang" className="relative scroll-mt-20 border-t border-line py-14 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t(about.eyebrow)} title={t(about.title)} />
        </Reveal>

        <div className="mt-8 grid gap-3.5 sm:mt-12 sm:gap-4 lg:grid-cols-12">
          {/* Bento 1: Personal Bio (7 cols) */}
          <Reveal delay={40} className="lg:col-span-7">
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:rounded-3xl sm:p-9">
              <div className="space-y-4 sm:space-y-5">
                <p className="text-base leading-relaxed text-paper/95 sm:text-xl">
                  {t(about.lead)}
                </p>
                {about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.id.slice(0, 24)}
                    className="text-sm leading-relaxed text-muted sm:text-base"
                  >
                    {t(paragraph)}
                  </p>
                ))}
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line/80 pt-5 sm:mt-8 sm:gap-5 sm:pt-6">
                {about.facts.map((fact) => (
                  <div key={fact.label.id}>
                    <dt className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-muted sm:text-[0.68rem] sm:tracking-[0.22em]">
                      {t(fact.label)}
                    </dt>
                    <dd className="mt-1 text-xs font-medium leading-snug text-paper/90 sm:text-sm">
                      {t(fact.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Reveal>

          {/* Bento 2: Real Interactive Mini Terminal (5 cols) */}
          <Reveal delay={100} className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-4 sm:rounded-3xl sm:p-6">
              <div>
                {/* Terminal top bar */}
                <div className="flex items-center justify-between border-b border-line/80 pb-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-red-500/75" />
                    <span className="size-2.5 rounded-full bg-amber-400/75" />
                    <span className="size-2.5 rounded-full bg-emerald-500/75" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                    <TerminalIcon className="size-3" aria-hidden="true" />
                    <span>dodi.sh</span>
                  </div>
                </div>

                {/* Output log */}
                <div
                  ref={outputRef}
                  className="subtle-scroll mt-3.5 h-[156px] space-y-1.5 overflow-y-auto pr-1.5 font-mono text-xs leading-relaxed sm:mt-4 sm:h-[212px]"
                >
                  {lines.map((line) => (
                    <p
                      key={line.id}
                      className={
                        line.kind === "cmd"
                          ? "text-paper"
                          : line.kind === "accent"
                            ? "text-emerald-400"
                            : "text-muted"
                      }
                    >
                      {line.kind === "cmd" ? (
                        <>
                          <span className="mr-1.5 text-muted">$</span>
                          {line.text}
                        </>
                      ) : (
                        line.text
                      )}
                    </p>
                  ))}
                </div>
              </div>

              {/* Prompt input + quick command pills */}
              <div className="mt-3.5 border-t border-line/80 pt-3 sm:mt-4 sm:pt-3.5">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    runCommand(input);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-line bg-elevated/80 px-3 py-2"
                >
                  <span className="font-mono text-xs text-emerald-400" aria-hidden="true">
                    $
                  </span>
                  <input
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder={
                      lang === "id" ? "ketik perintah (help)..." : "type a command (help)..."
                    }
                    aria-label={lang === "id" ? "Input perintah terminal" : "Terminal command input"}
                    className="w-full bg-transparent font-mono text-xs text-paper placeholder:text-muted/70 focus:outline-none"
                  />
                </form>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="cursor-pointer rounded-full border border-line bg-elevated/60 px-3 py-1.5 font-mono text-[0.68rem] text-muted transition-colors hover:border-paper/45 hover:text-paper sm:px-2.5 sm:py-1 sm:text-[0.65rem]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Bento 3: Live Local Clock + Availability Pulse (4 cols) */}
          <Reveal delay={140} className="lg:col-span-4">
            <SpotlightCard className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-5 sm:gap-6 sm:rounded-3xl sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-emerald-400">
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  {lang === "id" ? "Terbuka" : "Available"}
                </span>
                <Clock className="size-4 text-muted" aria-hidden="true" />
              </div>

              <div>
                <p className="font-mono text-3xl font-bold tracking-[-0.03em] text-paper tabular-nums sm:text-4xl">
                  {wibTime}
                  <span className="ml-2 text-xs font-normal tracking-[0.2em] text-muted">
                    WIB
                  </span>
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted sm:mt-2">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Probolinggo, Jawa Timur · UTC+7</span>
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Bento 4: Quick Highlights Metrics (8 cols) */}
          <Reveal delay={180} className="lg:col-span-8">
            <SpotlightCard className="grid h-full grid-cols-2 gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-4 sm:gap-4 sm:rounded-3xl sm:p-7">
              {metrics.map((metric) => (
                <div
                  key={metric.label.id}
                  className="flex flex-col justify-between rounded-xl border border-line/70 bg-elevated/45 p-3.5 sm:rounded-2xl sm:p-4"
                >
                  <p className="font-display text-2xl font-extrabold tracking-[-0.04em] text-paper sm:text-3xl">
                    {metric.value}
                  </p>
                  <div className="mt-3 sm:mt-4">
                    <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper/90 sm:text-[0.68rem] sm:tracking-[0.16em]">
                      {t(metric.label)}
                    </p>
                    <p className="mt-0.5 text-[0.68rem] leading-snug text-muted sm:text-[0.7rem]">
                      {t(metric.sub)}
                    </p>
                  </div>
                </div>
              ))}
            </SpotlightCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
