import { useEffect, useRef, useState } from "react";

import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/content/projects";
import { haptic } from "@/lib/haptics";
import { useLang } from "@/lib/i18n";

/**
 * Swipeable 3D perspective card deck for Featured Work on mobile (< sm):
 * - Horizontal scroll-snap carousel with peeking neighbor cards
 * - Real-time center-distance 3D depth scaling & subtle Y-axis angle
 * - Interactive pill progress dots & 01 / 03 counter with haptic tick
 */
export function MobileProjectDeck({ projects }: { projects: Project[] }) {
  const { lang } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const updateCards = () => {
      const centerX = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const cardCenter = el.offsetLeft + el.offsetWidth / 2;
        const dist = cardCenter - centerX;
        const norm = Math.max(-1, Math.min(1, dist / (track.clientWidth * 0.78)));
        const abs = Math.abs(norm);

        if (abs < closestDist) {
          closestDist = abs;
          closestIdx = idx;
        }

        if (!reduced) {
          const scale = 1 - abs * 0.065;
          const rotY = norm * -9;
          const opacity = 1 - abs * 0.32;
          el.style.transform = `perspective(900px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
        }
      });

      if (closestIdx !== activeRef.current) {
        activeRef.current = closestIdx;
        setActiveIndex(closestIdx);
        haptic("tap");
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        updateCards();
        raf = 0;
      });
    };

    updateCards();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [projects.length]);

  const jumpTo = (index: number) => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;
    haptic("tap");
    const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  return (
    <div className="mt-8 sm:hidden">
      <div
        ref={trackRef}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-[8vw] pb-2 pt-1"
      >
        {projects.map((project, index) => (
          <div
            key={project.slug}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="w-[82vw] max-w-[320px] shrink-0 snap-center will-change-transform"
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>

      {/* Deck progress indicator & swipe hint */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured projects">
          {projects.map((project, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${lang === "id" ? "Proyek" : "Project"} ${index + 1}`}
                onClick={() => jumpTo(index)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  active ? "w-7 bg-paper" : "w-2 bg-line hover:bg-muted"
                }`}
              />
            );
          })}
        </div>

        <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted tabular-nums">
          <span className="text-paper">0{activeIndex + 1}</span> / 0{projects.length}
          <span className="ml-2 text-muted/70">
            {lang === "id" ? "← Geser →" : "← Swipe →"}
          </span>
        </p>
      </div>
    </div>
  );
}
