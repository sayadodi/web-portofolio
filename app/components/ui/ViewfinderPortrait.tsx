import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Aperture,
  Check,
  Eye,
  Grid3X3,
  MessageCircle,
  RotateCw,
  Share2,
} from "lucide-react";

import { useCvModal } from "@/components/ui/CvModal";
import { PortfolioQr } from "@/components/ui/PortfolioQr";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { site } from "@/content/site";
import { haptic } from "@/lib/haptics";
import { useLang } from "@/lib/i18n";

interface ViewfinderPortraitProps {
  src: string;
  alt: string;
  name: string;
  year?: string;
}

/**
 * Signature IT × Cinematography hero portrait + flippable Digital ID Pass:
 * - Desktop: GSAP 3D perspective glass tilt following cursor with elastic return
 * - Mobile/Touch: live gyroscope tilt (deviceorientation), interactive finger-drag
 *   3D tilt, plus gentle ambient 3D floating tilt
 * - Front Face: Camera Viewfinder HUD, optional Rule-of-Thirds grid, Camera Shutter AF-Lock snap
 * - Back Face: Apple-Wallet style Digital Business Card with holographic foil, real scannable QR,
 *   instant WhatsApp / LinkedIn / CV / Native Share actions
 */
export function ViewfinderPortrait({
  src,
  alt,
  name,
  year = "2026",
}: ViewfinderPortraitProps) {
  const { lang } = useLang();
  const { openCvModal } = useCvModal();

  const tiltRef = useRef<HTMLDivElement>(null);
  const frontGlareRef = useRef<HTMLDivElement>(null);
  const backFoilRef = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<number>(0);

  const [flipped, setFlipped] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [afLocked, setAfLocked] = useState(false);
  const [shutterKey, setShutterKey] = useState(0);
  const [shareState, setShareState] = useState<"idle" | "done">("idle");

  useEffect(() => {
    const card = tiltRef.current;
    if (!card) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.set(card, { transformPerspective: 900, transformOrigin: "center center" });

    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3.out" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3.out" });

    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    const setSheen = (gx: number, gy: number, opacity: string) => {
      const xStr = `${Math.round(gx)}%`;
      const yStr = `${Math.round(gy)}%`;
      const front = frontGlareRef.current;
      const back = backFoilRef.current;
      if (front) {
        front.style.setProperty("--glare-x", xStr);
        front.style.setProperty("--glare-y", yStr);
        front.style.opacity = opacity;
      }
      if (back) {
        back.style.setProperty("--glare-x", xStr);
        back.style.setProperty("--glare-y", yStr);
        back.style.opacity = opacity;
      }
    };

    const applyPoint = (clientX: number, clientY: number, maxDeg: number) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = clamp((clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((clientY - rect.top) / rect.height, 0, 1);

      rotX((0.5 - py) * maxDeg);
      rotY((px - 0.5) * maxDeg);
      setSheen(px * 100, py * 100, "1");
    };

    const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;

    if (!coarse) {
      const onMove = (event: PointerEvent) => {
        applyPoint(event.clientX, event.clientY, 15);
      };

      const onLeave = () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.65,
          ease: "elastic.out(1, 0.55)",
        });
        setSheen(50, 35, "0");
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);

      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(card);
      };
    }

    // Mobile / Touch: ambient 3D breathing tilt + touch drag + live gyroscope parallax
    let isTouching = false;
    let hasGyro = false;
    let baseBeta: number | null = null;
    let gyroRequested = false;
    let ambientResumeAt = 0;
    let rafId = 0;

    const tickAmbient = (now: number) => {
      if (!isTouching && !hasGyro && now >= ambientResumeAt) {
        const t = now * 0.001;
        rotX(Math.sin(t * 0.95) * 5.5);
        rotY(Math.cos(t * 0.72) * 7.5);
        setSheen(50 + Math.cos(t * 0.72) * 34, 50 - Math.sin(t * 0.95) * 30, "0.85");
      }
      rafId = window.requestAnimationFrame(tickAmbient);
    };
    rafId = window.requestAnimationFrame(tickAmbient);

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (isTouching) return;
      if (event.gamma === null || event.beta === null) return;
      if (Math.abs(event.gamma) < 0.15 && Math.abs(event.beta) < 0.15) return;

      hasGyro = true;
      if (baseBeta === null) baseBeta = event.beta;

      const normX = clamp(event.gamma / 28, -1, 1);
      const normY = clamp((event.beta - baseBeta) / 28, -1, 1);

      rotY(normX * 14);
      rotX(-normY * 12);
      setSheen(50 + normX * 40, 50 + normY * 38, "0.95");
    };

    const attachGyro = () => {
      window.addEventListener("deviceorientation", onOrientation, { passive: true });
    };

    type OrientationWithPermission = typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<"granted" | "denied">;
    };
    const OrientationApi =
      typeof DeviceOrientationEvent !== "undefined"
        ? (DeviceOrientationEvent as OrientationWithPermission)
        : undefined;

    if (OrientationApi && typeof OrientationApi.requestPermission !== "function") {
      attachGyro();
    }

    const requestIosGyroOnce = () => {
      if (gyroRequested) return;
      gyroRequested = true;
      if (OrientationApi && typeof OrientationApi.requestPermission === "function") {
        OrientationApi.requestPermission()
          .then((state) => {
            if (state === "granted") attachGyro();
          })
          .catch(() => {});
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      requestIosGyroOnce();
      const touch = event.touches[0];
      if (!touch) return;
      isTouching = true;
      applyPoint(touch.clientX, touch.clientY, 20);
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      isTouching = true;
      applyPoint(touch.clientX, touch.clientY, 20);
    };

    const onTouchEnd = () => {
      isTouching = false;
      if (!hasGyro) {
        ambientResumeAt = performance.now() + 650;
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.55)",
        });
      }
    };

    card.addEventListener("touchstart", onTouchStart, { passive: true });
    card.addEventListener("touchmove", onTouchMove, { passive: true });
    card.addEventListener("touchend", onTouchEnd, { passive: true });
    card.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("deviceorientation", onOrientation);
      card.removeEventListener("touchstart", onTouchStart);
      card.removeEventListener("touchmove", onTouchMove);
      card.removeEventListener("touchend", onTouchEnd);
      card.removeEventListener("touchcancel", onTouchEnd);
      gsap.killTweensOf(card);
    };
  }, []);

  const toggleFlip = () => {
    haptic("snap");
    setFlipped((prev) => !prev);
  };

  const triggerShutter = () => {
    haptic("shutter");
    if (flipped) setFlipped(false);
    setShutterKey((k) => k + 1);
    setAfLocked(true);
    window.setTimeout(() => setAfLocked(false), 1100);
  };

  const handleFrontTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 320) {
      toggleFlip();
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  const handleNativeShare = async () => {
    haptic("tap");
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
        // User cancelled or share unavailable — fallback to copy
      }
    }

    try {
      await navigator.clipboard?.writeText(site.siteUrl);
      setShareState("done");
      window.setTimeout(() => setShareState("idle"), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <figure className="group relative" style={{ perspective: "1000px" }}>
      {/* Outer GSAP 3D Tilt Stage */}
      <div
        ref={tiltRef}
        className="relative aspect-[4/5] w-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Inner 180deg Flip Container */}
        <div
          className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* ================= FRONT FACE: CAMERA VIEWFINDER PORTRAIT ================= */}
          <div
            onClick={handleFrontTap}
            className={`absolute inset-0 overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_28px_80px_-38px_rgba(0,0,0,0.92)] ${
              flipped ? "pointer-events-none" : "pointer-events-auto"
            }`}
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          >
            <img
              src={src}
              width={840}
              height={1050}
              alt={alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
            />

            {/* Rule-of-Thirds Composition Grid (optional toggle) */}
            {showGrid && (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="absolute inset-y-0 left-1/3 w-px bg-white/25" />
                <span className="absolute inset-y-0 left-2/3 w-px bg-white/25" />
                <span className="absolute inset-x-0 top-1/3 h-px bg-white/25" />
                <span className="absolute inset-x-0 top-2/3 h-px bg-white/25" />
              </div>
            )}

            {/* Camera shutter blink flash */}
            {shutterKey > 0 && (
              <div
                key={shutterKey}
                className="viewfinder-shutter-flash pointer-events-none absolute inset-0 bg-white"
                aria-hidden="true"
              />
            )}

            {/* Specular glass sheen following cursor / tilt */}
            <div
              ref={frontGlareRef}
              className="viewfinder-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              aria-hidden="true"
            />

            {/* Contrast vignette for HUD telemetry */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/55 opacity-60 transition-opacity duration-300 group-hover:opacity-90"
              aria-hidden="true"
            />

            {/* Camera Viewfinder HUD Overlay */}
            <div
              className="pointer-events-none absolute inset-2.5 flex flex-col justify-between transition-all duration-300 sm:inset-4"
              aria-hidden="true"
            >
              {/* Corner framing brackets */}
              <span
                className={`absolute left-0 top-0 h-3 w-3 border-l-[1.5px] border-t-[1.5px] transition-all duration-300 sm:h-4 sm:w-4 ${
                  afLocked
                    ? "border-emerald-400"
                    : "border-white/55 group-hover:left-1 group-hover:top-1 group-hover:border-white/95"
                }`}
              />
              <span
                className={`absolute right-0 top-0 h-3 w-3 border-r-[1.5px] border-t-[1.5px] transition-all duration-300 sm:h-4 sm:w-4 ${
                  afLocked
                    ? "border-emerald-400"
                    : "border-white/55 group-hover:right-1 group-hover:top-1 group-hover:border-white/95"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-3 w-3 border-b-[1.5px] border-l-[1.5px] transition-all duration-300 sm:h-4 sm:w-4 ${
                  afLocked
                    ? "border-emerald-400"
                    : "border-white/55 group-hover:bottom-1 group-hover:left-1 group-hover:border-white/95"
                }`}
              />
              <span
                className={`absolute bottom-0 right-0 h-3 w-3 border-b-[1.5px] border-r-[1.5px] transition-all duration-300 sm:h-4 sm:w-4 ${
                  afLocked
                    ? "border-emerald-400"
                    : "border-white/55 group-hover:bottom-1 group-hover:right-1 group-hover:border-white/95"
                }`}
              />

              {/* Top viewfinder telemetry */}
              <div className="flex items-center justify-between gap-1.5 px-1.5 pt-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/85 sm:px-2.5 sm:pt-1.5 sm:text-[0.62rem] sm:tracking-[0.2em]">
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-black/50 px-1.5 py-0.5 backdrop-blur-sm sm:gap-1.5 sm:px-2">
                  <span className="viewfinder-rec-dot size-1.5 rounded-full bg-red-500" />
                  <span>REC</span>
                </span>
                <span className="truncate rounded-full bg-black/50 px-1.5 py-0.5 text-white/80 opacity-85 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 sm:px-2">
                  PROBOLINGGO · ID
                </span>
              </div>

              {/* Center focus reticle (hover or shutter AF-Lock) */}
              <div
                className={`flex flex-col items-center justify-center gap-1 transition-opacity duration-200 ${
                  afLocked ? "opacity-100" : "opacity-0 group-hover:opacity-75"
                }`}
              >
                <div className="relative size-9">
                  <span
                    className={`absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 ${
                      afLocked ? "bg-emerald-400" : "bg-white/75"
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 ${
                      afLocked ? "bg-emerald-400" : "bg-white/75"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 ${
                      afLocked ? "bg-emerald-400" : "bg-white/75"
                    }`}
                  />
                  <span
                    className={`absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 ${
                      afLocked ? "bg-emerald-400" : "bg-white/75"
                    }`}
                  />
                </div>
                {afLocked && (
                  <span className="rounded bg-black/65 px-1.5 py-0.5 font-mono text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    AF LOCK
                  </span>
                )}
              </div>

              {/* Bottom camera telemetry */}
              <div className="flex items-center justify-between gap-1.5 px-2 pb-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/80 opacity-80 transition-opacity duration-300 group-hover:opacity-100 sm:px-2.5 sm:pb-1.5 sm:text-[0.6rem] sm:tracking-[0.18em]">
                <span>4:5 · RAW · f/1.8</span>
                <span className={afLocked ? "text-emerald-400" : ""}>
                  {afLocked ? "AF-S" : "AF-C"}
                </span>
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/15"
              aria-hidden="true"
            />
          </div>

          {/* ================= BACK FACE: DIGITAL BUSINESS CARD / POCKET PASS ================= */}
          <div
            className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-paper/25 bg-surface p-3.5 shadow-[0_28px_80px_-38px_rgba(0,0,0,0.92)] sm:p-5 ${
              flipped ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {/* Holographic titanium sheen reacting to tilt/gyro */}
            <div
              ref={backFoilRef}
              className="holo-foil pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300"
              aria-hidden="true"
            />

            {/* Pass Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-line/80 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm font-black tracking-tight text-paper sm:text-base">
                  Dr.
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-emerald-400 sm:px-2 sm:text-[0.56rem]">
                  <span className="size-1 rounded-full bg-emerald-400" aria-hidden="true" />
                  PASS · {year}
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFlip();
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line bg-elevated/85 px-2 py-0.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-muted transition-colors hover:border-paper/50 hover:text-paper sm:px-2.5 sm:py-1 sm:text-[0.6rem]"
                aria-label={lang === "id" ? "Balik ke foto" : "Flip to photo"}
              >
                <RotateCw className="size-2.5 sm:size-3" aria-hidden="true" />
                <span>{lang === "id" ? "Foto" : "Photo"}</span>
              </button>
            </div>

            {/* Center QR + Identity */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-black/10 sm:rounded-2xl sm:p-2">
                <PortfolioQr className="size-[84px] sm:size-[122px]" />
              </div>
              <p className="mt-2 font-display text-xs font-bold leading-tight text-paper sm:mt-3 sm:text-base">
                {name}
              </p>
              <p className="mt-0.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-muted sm:text-[0.62rem]">
                S1 Teknik Informatika · IPK 3.93
              </p>
            </div>

            {/* Bottom Quick Actions (2x2) */}
            <div className="relative z-10 grid grid-cols-2 gap-1.5 sm:gap-2">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => haptic("tap")}
                className="inline-flex items-center justify-center gap-1 rounded-full bg-paper px-2 py-1.5 font-mono text-[0.56rem] font-semibold uppercase tracking-[0.08em] text-ink transition-opacity hover:opacity-90 sm:py-2 sm:text-[0.65rem]"
              >
                <MessageCircle className="size-3 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => haptic("tap")}
                className="inline-flex items-center justify-center gap-1 rounded-full border border-line bg-elevated/90 px-2 py-1.5 font-mono text-[0.56rem] font-semibold uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/45 sm:py-2 sm:text-[0.65rem]"
              >
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  haptic("tap");
                  openCvModal();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-full border border-line bg-elevated/90 px-2 py-1.5 font-mono text-[0.56rem] font-semibold uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/45 sm:py-2 sm:text-[0.65rem]"
              >
                <Eye className="size-3 shrink-0" aria-hidden="true" />
                <span>CV</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNativeShare();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-full border border-line bg-elevated/90 px-2 py-1.5 font-mono text-[0.56rem] font-semibold uppercase tracking-[0.08em] text-paper transition-colors hover:border-paper/45 sm:py-2 sm:text-[0.65rem]"
              >
                {shareState === "done" ? (
                  <>
                    <Check className="size-3 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">
                      {lang === "id" ? "Disalin" : "Copied"}
                    </span>
                  </>
                ) : (
                  <>
                    <Share2 className="size-3 shrink-0" aria-hidden="true" />
                    <span>{lang === "id" ? "Bagikan" : "Share"}</span>
                  </>
                )}
              </button>
            </div>

            <div
              className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/15"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Caption + Interactive Camera / Flip Controls */}
      <figcaption className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted sm:mt-3.5 sm:text-[0.68rem] sm:tracking-[0.18em]">
        <span className="truncate sm:hidden">
          Dodi · {year}
        </span>
        <span className="hidden truncate sm:inline">
          <ScrambleText text={name} />
        </span>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => {
              haptic("tap");
              setShowGrid((v) => !v);
              if (flipped) setFlipped(false);
            }}
            aria-pressed={showGrid}
            aria-label={lang === "id" ? "Toggle grid kamera" : "Toggle camera grid"}
            title={lang === "id" ? "Grid 3×3" : "Rule of thirds grid"}
            className={`inline-flex size-6 cursor-pointer items-center justify-center rounded-full border transition-colors sm:size-7 ${
              showGrid && !flipped
                ? "border-paper/60 bg-paper text-ink"
                : "border-line bg-surface/80 text-muted hover:border-paper/40 hover:text-paper"
            }`}
          >
            <Grid3X3 className="size-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={triggerShutter}
            aria-label={lang === "id" ? "Fokus & jepret kamera" : "Focus & camera shutter"}
            title={lang === "id" ? "Fokus AF-Lock" : "AF-Lock shutter"}
            className={`inline-flex size-6 cursor-pointer items-center justify-center rounded-full border transition-colors sm:size-7 ${
              afLocked
                ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-400"
                : "border-line bg-surface/80 text-muted hover:border-paper/40 hover:text-paper"
            }`}
          >
            <Aperture className="size-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleFlip}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? lang === "id"
                  ? "Balik ke foto profil"
                  : "Flip back to photo"
                : lang === "id"
                  ? "Balik ke Kartu Nama Digital"
                  : "Flip to Digital ID Card"
            }
            className={`inline-flex h-6 cursor-pointer items-center gap-1 rounded-full border px-2 font-mono text-[0.55rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:h-7 sm:px-2.5 sm:text-[0.6rem] ${
              flipped
                ? "border-paper bg-paper text-ink"
                : "border-line bg-surface/80 text-paper hover:border-paper/50 hover:bg-paper/10"
            }`}
          >
            <RotateCw className="size-2.5 sm:size-3" aria-hidden="true" />
            <span>{flipped ? (lang === "id" ? "Foto" : "Photo") : "ID Card"}</span>
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
