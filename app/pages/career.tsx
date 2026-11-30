import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap } from "lucide-react";

import type { Route } from "./+types/career";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { educationList, timeline } from "@/content/career";
import { ui } from "@/content/ui";
import { useLang, useLocalizedTitle } from "@/lib/i18n";
import { buildPageMeta } from "@/lib/meta";

export const meta: Route.MetaFunction = () =>
  buildPageMeta({
    title: "Karier & Pengalaman — Dodi Dwi Riskianto",
    description:
      "Riwayat pengalaman kerja, magang, organisasi, dan pendidikan Dodi Dwi Riskianto di bidang teknologi informasi dan multimedia.",
    path: "/career",
  });

export default function Career() {
  const { t } = useLang();
  useLocalizedTitle({
    id: "Karier — Dodi Dwi Riskianto",
    en: "Career — Dodi Dwi Riskianto",
  });

  const timelineRef = useRef<HTMLOListElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = timelineRef.current;
    const beam = beamRef.current;
    if (!list || !beam) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      beam.style.transform = "scaleY(1)";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        beam,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 72%",
            end: "bottom 68%",
            scrub: 0.35,
          },
        },
      );

      const nodes = list.querySelectorAll<HTMLElement>("[data-timeline-node]");
      nodes.forEach((node) => {
        ScrollTrigger.create({
          trigger: node,
          start: "top 70%",
          onEnter: () => {
            node.dataset.lit = "true";
          },
          onLeaveBack: () => {
            node.dataset.lit = "false";
          },
        });
      });
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <div className="py-10 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={t(ui.career.eyebrow)}
            title={t(ui.career.title)}
            description={t(ui.career.description)}
          />
        </Reveal>

        {/* ---------------- Experience Timeline with Scroll-Linked Beam ---------------- */}
        <div className="mt-10 sm:mt-14">
          <Reveal delay={20}>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg border border-line bg-surface text-paper">
                <Briefcase className="size-3.5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-paper">
                {t(ui.career.experienceHeading)}
              </h2>
            </div>
          </Reveal>

          <ol ref={timelineRef} className="relative mt-8 space-y-10 pl-7 sm:pl-9">
            {/* Static base track */}
            <div
              className="pointer-events-none absolute bottom-2 left-[5px] top-2 w-px bg-line/70"
              aria-hidden="true"
            />
            {/* Scroll-linked glowing beam */}
            <div
              ref={beamRef}
              className="timeline-beam pointer-events-none absolute bottom-2 left-[4.5px] top-2 w-[2px] origin-top rounded-full will-change-transform"
              style={{ transform: "scaleY(0)" }}
              aria-hidden="true"
            />

            {timeline.map((item, index) => (
              <Reveal as="li" key={item.title.id} delay={index * 70} className="group relative">
                {/* Timeline node that lights up as the scroll beam passes */}
                <span
                  data-timeline-node="true"
                  data-lit="false"
                  className="absolute -left-[1.75rem] top-1.5 size-3 rounded-full border-2 border-line bg-surface transition-all duration-300 data-[lit=true]:scale-110 data-[lit=true]:border-paper data-[lit=true]:bg-paper data-[lit=true]:shadow-[0_0_12px_rgba(255,255,255,0.75)] sm:-left-[2.25rem]"
                />

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                    {t(item.period)}
                  </span>

                  {item.roleType && (
                    <span className="rounded-full border border-paper/15 bg-paper/5 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-paper/80">
                      {t(item.roleType)}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-paper sm:text-2xl">
                  {t(item.title)}
                </h3>

                <p className="mt-1 font-mono text-xs font-medium text-paper/80">
                  {t(item.org)}
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {t(item.detail)}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* ---------------- Formal Education ---------------- */}
        <div className="mt-20 border-t border-line pt-14">
          <Reveal delay={40}>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg border border-line bg-surface text-paper">
                <GraduationCap className="size-3.5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-paper">
                {t(ui.career.educationHeading)}
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {educationList.map((edu, index) => (
              <Reveal key={edu.title.id} delay={index * 80}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-paper/40 sm:p-7">
                  <div>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                      {t(edu.period)}
                    </span>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-paper">
                      {t(edu.title)}
                    </h3>

                    <p className="mt-1.5 font-mono text-xs font-medium text-paper/80">
                      {t(edu.org)}
                    </p>

                    {edu.detail && (
                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        {t(edu.detail)}
                      </p>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
