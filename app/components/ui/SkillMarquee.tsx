import type { CSSProperties } from "react";

import { Container } from "@/components/ui/Container";
import { getSkillBrand, SkillIcon } from "@/components/ui/SkillIcon";

interface MarqueeRowConfig {
  id: string;
  skills: string[];
  direction: "left" | "right";
  durationSeconds: number;
}

function SkillPill({
  name,
  isRepeat = false,
}: {
  name: string;
  isRepeat?: boolean;
}) {
  const brand = getSkillBrand(name);

  return (
    <span
      data-marquee-repeat={isRepeat ? "true" : undefined}
      aria-hidden={isRepeat ? "true" : undefined}
      className="skill-pill select-none"
      style={{ "--skill-glow": brand.glow } as CSSProperties}
    >
      <span className="skill-pill-icon">
        <SkillIcon name={name} className="size-4 shrink-0" />
      </span>
      <span className="skill-pill-label">{name}</span>
    </span>
  );
}

function MarqueeRow({
  skills,
  direction,
  durationSeconds,
}: Omit<MarqueeRowConfig, "id">) {
  const copiesPerSegment = skills.length <= 8 ? 3 : 2;
  const copyIndices = Array.from({ length: copiesPerSegment }, (_, idx) => idx);

  return (
    <div className="skill-marquee-viewport py-2">
      <div
        className={`skill-marquee-track ${
          direction === "left" ? "skill-marquee-left" : "skill-marquee-right"
        }`}
        style={{ "--marquee-duration": `${durationSeconds}s` } as CSSProperties}
      >
        {/* Primary segment */}
        <div className="skill-marquee-segment flex shrink-0 items-center gap-3 pr-3">
          {copyIndices.map((copyIndex) =>
            skills.map((skill) => (
              <SkillPill
                key={`primary-${copyIndex}-${skill}`}
                name={skill}
                isRepeat={copyIndex > 0}
              />
            )),
          )}
        </div>

        {/* Seamless loop duplicate */}
        <div
          data-marquee-clone="true"
          aria-hidden="true"
          className="skill-marquee-segment flex shrink-0 items-center gap-3 pr-3"
        >
          {copyIndices.map((copyIndex) =>
            skills.map((skill) => (
              <SkillPill key={`clone-${copyIndex}-${skill}`} name={skill} />
            )),
          )}
        </div>
      </div>
    </div>
  );
}

export function SkillMarquee({
  label,
  rows,
}: {
  label: string;
  rows: MarqueeRowConfig[];
}) {
  return (
    <section
      aria-label={label}
      className="relative overflow-x-clip border-y border-line bg-surface/45 py-8 sm:py-10"
    >
      <Container className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="size-1.5 rounded-full bg-paper/80 shadow-[0_0_8px_rgba(255,255,255,0.65)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-muted">
            {label}
          </span>
        </div>
        <span className="hidden h-px flex-1 bg-line/70 sm:block" aria-hidden="true" />
      </Container>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <MarqueeRow
            key={row.id}
            skills={row.skills}
            direction={row.direction}
            durationSeconds={row.durationSeconds}
          />
        ))}
      </div>
    </section>
  );
}
