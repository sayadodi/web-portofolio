import { useEffect, useRef } from "react";
import gsap from "gsap";

import { ScrambleText } from "@/components/ui/ScrambleText";

interface ViewfinderPortraitProps {
  src: string;
  alt: string;
  name: string;
  year?: string;
}

/**
 * Signature IT × Cinematography hero portrait:
 * - GSAP 3D perspective glass tilt following cursor with elastic return
 * - Specular glass glare overlay
 * - Minimalist camera viewfinder HUD (corner brackets, REC dot, Probolinggo ID, RAW f/1.8)
 */
export function ViewfinderPortrait({
  src,
  alt,
  name,
  year = "2026",
}: ViewfinderPortraitProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !glare) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (reduced || coarse) return;

    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      rotX((0.5 - py) * 14);
      rotY((px - 0.5) * 14);

      glare.style.setProperty("--glare-x", `${Math.round(px * 100)}%`);
      glare.style.setProperty("--glare-y", `${Math.round(py * 100)}%`);
      glare.style.opacity = "1";
    };

    const onLeave = () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.55)",
      });
      glare.style.opacity = "0";
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);

    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(card);
    };
  }, []);

  return (
    <figure className="group relative" style={{ perspective: "1000px" }}>
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_28px_80px_-38px_rgba(0,0,0,0.92)] will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <img
          src={src}
          width={840}
          height={1050}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />

        {/* Specular glass sheen following cursor */}
        <div
          ref={glareRef}
          className="viewfinder-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          aria-hidden="true"
        />

        {/* Subtle bottom vignette so HUD telemetry always has strong contrast */}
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
          <span className="absolute left-0 top-0 h-3 w-3 border-l-[1.5px] border-t-[1.5px] border-white/55 transition-all duration-300 group-hover:left-1 group-hover:top-1 group-hover:border-white/95 sm:h-4 sm:w-4" />
          <span className="absolute right-0 top-0 h-3 w-3 border-r-[1.5px] border-t-[1.5px] border-white/55 transition-all duration-300 group-hover:right-1 group-hover:top-1 group-hover:border-white/95 sm:h-4 sm:w-4" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b-[1.5px] border-l-[1.5px] border-white/55 transition-all duration-300 group-hover:bottom-1 group-hover:left-1 group-hover:border-white/95 sm:h-4 sm:w-4" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b-[1.5px] border-r-[1.5px] border-white/55 transition-all duration-300 group-hover:bottom-1 group-hover:right-1 group-hover:border-white/95 sm:h-4 sm:w-4" />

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

          {/* Center focus reticle (appears gently on hover) */}
          <div className="flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-75">
            <div className="relative size-9">
              <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-white/70" />
              <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-white/70" />
              <span className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 bg-white/70" />
              <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 bg-white/70" />
            </div>
          </div>

          {/* Bottom camera telemetry */}
          <div className="flex items-center justify-between gap-1.5 px-2 pb-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-white/80 opacity-80 transition-opacity duration-300 group-hover:opacity-100 sm:px-2.5 sm:pb-1.5 sm:text-[0.6rem] sm:tracking-[0.18em]">
            <span>4:5 · RAW · f/1.8</span>
            <span>AF-C</span>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/15"
          aria-hidden="true"
        />
      </div>

      <figcaption className="mt-2.5 flex items-center justify-between gap-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted sm:mt-4 sm:gap-4 sm:text-[0.7rem] sm:tracking-[0.22em]">
        <ScrambleText text={name} />
        <span>{year}</span>
      </figcaption>
    </figure>
  );
}
