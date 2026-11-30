import { ArrowRight, ArrowUpRight, Eye } from "lucide-react";
import { Link } from "react-router";

import type { Route } from "./+types/home";
import { AboutBento } from "@/components/ui/AboutBento";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useCvModal } from "@/components/ui/CvModal";
import { Magnetic } from "@/components/ui/Magnetic";
import { MobileProjectDeck } from "@/components/ui/MobileProjectDeck";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillMarquee } from "@/components/ui/SkillMarquee";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ViewfinderPortrait } from "@/components/ui/ViewfinderPortrait";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { ui } from "@/content/ui";
import { useLang, useLocalizedTitle } from "@/lib/i18n";
import { buildPageMeta } from "@/lib/meta";

export const meta: Route.MetaFunction = () =>
  buildPageMeta({
    title: `${site.name} — ${site.role.id}`,
    description: site.tagline.id,
    path: "/",
  });

const featured = projects.filter((project) => project.featured).slice(0, 3);
const techSkills = skillGroups
  .filter((group) => group.id !== "multimedia")
  .flatMap((group) => group.skills.map((skill) => skill.name));
const creativeSkills = skillGroups
  .filter((group) => group.id === "multimedia")
  .flatMap((group) => group.skills.map((skill) => skill.name));
const marqueeRows = [
  { id: "tech-systems", skills: techSkills, direction: "left" as const, durationSeconds: 70 },
  { id: "creative-suite", skills: creativeSkills, direction: "right" as const, durationSeconds: 62 },
];

export default function Home() {
  const { t } = useLang();
  const { openCvModal } = useCvModal();
  useLocalizedTitle({
    id: `${site.name} — ${site.role.id}`,
    en: `${site.name} — ${site.role.en}`,
  });

  return (
    <div className="relative">
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex items-center py-6 pb-14 sm:py-16 md:min-h-[calc(100dvh-72px)] md:py-20">
        <Container>
          <div className="grid items-center gap-6 sm:gap-10 md:grid-cols-[minmax(0,1fr)_320px] md:gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
            <div className="order-2 md:order-1">
              <div className="intro flex items-center gap-2.5 sm:gap-3">
                <span className="size-1.5 rounded-full bg-paper" aria-hidden="true" />
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted sm:text-[0.7rem] sm:tracking-[0.28em]">
                  <ScrambleText text={t(ui.home.badge)} />
                </p>
              </div>

              <div className="intro" style={{ animationDelay: "80ms" }}>
                <h1 className="mt-3 font-display text-[clamp(1.68rem,6.6vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.03em] text-paper sm:mt-5">
                  {t(site.greeting)}
                </h1>
              </div>

              <p
                className="intro mt-3 max-w-xl text-[0.93rem] leading-relaxed text-muted sm:mt-5 sm:text-lg"
                style={{ animationDelay: "150ms" }}
              >
                {t(site.intro)}
              </p>

              <div
                className="intro mt-6 grid grid-cols-2 items-center gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3"
                style={{ animationDelay: "220ms" }}
              >
                <Magnetic className="w-full sm:w-auto">
                  <Button
                    to="/projects"
                    size="sm"
                    className="h-11 w-full whitespace-nowrap sm:h-12 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    {t(ui.home.viewWork)}
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Button>
                </Magnetic>
                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={openCvModal}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line px-2.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.03em] text-paper transition-all duration-200 hover:border-paper/50 hover:bg-paper/5 sm:h-12 sm:w-auto sm:gap-2 sm:px-6 sm:text-xs sm:tracking-[0.16em]"
                  >
                    <Eye className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                    <span>{t(ui.home.downloadCv)}</span>
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="intro order-1 mx-auto w-full max-w-[232px] sm:max-w-[270px] md:order-2 md:mx-0 md:max-w-none">
              <ViewfinderPortrait
                src="/portrait.webp?v=2"
                alt={t(ui.home.photoAlt)}
                name={site.name}
                year="2026"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- About Bento + Live Terminal ---------------- */}
      <AboutBento />

      {/* ---------------- Toolkit ---------------- */}
      <SkillMarquee label={t(ui.home.toolkit)} rows={marqueeRows} />

      {/* ---------------- Selected work ---------------- */}
      <section className="relative py-14 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow={t(ui.home.workEyebrow)}
                title={
                  <>
                    {t(ui.home.workTitleA)}
                    <br />
                    {t(ui.home.workTitleB)}
                  </>
                }
              />
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-paper"
              >
                {t(ui.home.allProjects)}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          {/* Mobile: Swipeable 3D Project Deck */}
          <MobileProjectDeck projects={featured} />

          {/* Tablet/Desktop: 3-Column Grid */}
          <ul className="mt-12 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal as="li" key={project.slug} delay={index * 80}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------------- Explore ---------------- */}
      <section className="relative border-t border-line py-14 sm:py-24">
        <Container>
          <Reveal>
            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              {[
                {
                  to: "/career",
                  eyebrow: t(ui.home.explore.careerEyebrow),
                  title: t(ui.home.explore.careerTitle),
                  description: t(ui.home.explore.careerDescription),
                },
                {
                  to: "/certificates",
                  eyebrow: t(ui.home.explore.certificatesEyebrow),
                  title: t(ui.home.explore.certificatesTitle),
                  description: t(ui.home.explore.certificatesDescription),
                },
              ].map((item) => (
                <SpotlightCard
                  key={item.to}
                  className="group rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-paper/40 sm:rounded-3xl"
                >
                  <Link
                    to={item.to}
                    className="relative z-10 flex h-full flex-col justify-between gap-6 p-5 sm:gap-10 sm:p-9"
                  >
                    <div>
                      <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-muted">
                        <ScrambleText text={item.eyebrow} />
                      </p>
                      <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="size-5 text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                      aria-hidden="true"
                    />
                  </Link>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
