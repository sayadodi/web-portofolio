import { useId } from "react";
import {
  Camera,
  ClipboardCheck,
  Cpu,
  Database,
  Monitor,
  ShieldCheck,
  Video,
  Workflow,
  Wrench,
} from "lucide-react";

export interface SkillBrand {
  glow: string;
  accent: string;
}

export function getSkillBrand(name: string): SkillBrand {
  const normalized = name.toLowerCase().trim();

  if (normalized.includes("python")) {
    return { glow: "#3776AB", accent: "#4B8BBE" };
  }
  if (normalized.includes("excel")) {
    return { glow: "#217346", accent: "#33C481" };
  }
  if (normalized.includes("flutter")) {
    return { glow: "#42A5F5", accent: "#54C5F8" };
  }
  if (normalized.includes("laravel")) {
    return { glow: "#FF2D20", accent: "#FF2D20" };
  }
  if (normalized.includes("mysql") || normalized.includes("database")) {
    return { glow: "#4479A1", accent: "#60A5FA" };
  }
  if (normalized.includes("tailwind")) {
    return { glow: "#38BDF8", accent: "#38BDF8" };
  }
  if (normalized.includes("ai") || normalized.includes("agent")) {
    return { glow: "#A855F7", accent: "#C084FC" };
  }
  if (normalized.includes("office") || normalized.includes("microsoft")) {
    return { glow: "#F25022", accent: "#F25022" };
  }
  if (normalized.includes("workflow") || normalized.includes("digitiz")) {
    return { glow: "#6366F1", accent: "#818CF8" };
  }
  if (normalized.includes("verif") || normalized.includes("report")) {
    return { glow: "#14B8A6", accent: "#2DD4BF" };
  }
  if (normalized.includes("k3") || normalized.includes("safety")) {
    return { glow: "#F59E0B", accent: "#FBBF24" };
  }
  if (normalized.includes("support") || normalized.includes("troubleshoot")) {
    return { glow: "#10B981", accent: "#10B981" };
  }
  if (normalized.includes("windows") || normalized.includes("system")) {
    return { glow: "#00A4EF", accent: "#00A4EF" };
  }
  if (normalized.includes("hardware") || normalized.includes("peripheral")) {
    return { glow: "#F59E0B", accent: "#F59E0B" };
  }
  if (normalized.includes("premiere")) {
    return { glow: "#9999FF", accent: "#9999FF" };
  }
  if (normalized.includes("after effects")) {
    return { glow: "#C77DFF", accent: "#D291FF" };
  }
  if (normalized.includes("lightroom")) {
    return { glow: "#31A8FF", accent: "#31A8FF" };
  }
  if (normalized.includes("photoshop")) {
    return { glow: "#31A8FF", accent: "#31A8FF" };
  }
  if (normalized.includes("videograph") || normalized.includes("video")) {
    return { glow: "#F43F5E", accent: "#F43F5E" };
  }
  if (normalized.includes("photograph") || normalized.includes("foto")) {
    return { glow: "#06B6D4", accent: "#06B6D4" };
  }

  return { glow: "#A1A1AA", accent: "#A1A1AA" };
}

export function SkillIcon({
  name,
  className = "size-4 shrink-0",
}: {
  name: string;
  className?: string;
}) {
  const normalized = name.toLowerCase().trim();
  const uid = useId();

  // Microsoft Excel — Official Excel Green (#107C41 / #33C481)
  if (normalized.includes("excel")) {
    return (
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#33C481]/70 bg-[#107C41] font-sans text-[10px] font-black leading-none text-white"
        aria-hidden="true"
      >
        X
      </span>
    );
  }

  // MySQL / Database — Official MySQL Blue (#4479A1)
  if (normalized.includes("mysql") || normalized.includes("database")) {
    return <Database className={className} style={{ color: "#60A5FA" }} aria-hidden="true" />;
  }

  // Workflow Digitization — Process Indigo
  if (normalized.includes("workflow") || normalized.includes("digitiz")) {
    return <Workflow className={className} style={{ color: "#818CF8" }} aria-hidden="true" />;
  }

  // Data Verification & Reporting — Analytical Teal
  if (normalized.includes("verif") || normalized.includes("report")) {
    return <ClipboardCheck className={className} style={{ color: "#2DD4BF" }} aria-hidden="true" />;
  }

  // Industrial Safety (K3) — HSE Safety Amber
  if (normalized.includes("k3") || normalized.includes("safety")) {
    return <ShieldCheck className={className} style={{ color: "#FBBF24" }} aria-hidden="true" />;
  }

  // IT Support & Troubleshooting — Diagnostic Emerald
  if (normalized.includes("support") || normalized.includes("troubleshoot")) {
    return <Wrench className={className} style={{ color: "#10B981" }} aria-hidden="true" />;
  }

  // Windows & System Setup — Windows 11 Blue
  if (normalized.includes("windows") || normalized.includes("system")) {
    return <Monitor className={className} style={{ color: "#00A4EF" }} aria-hidden="true" />;
  }

  // Hardware & Peripherals — Silicon Amber Gold
  if (normalized.includes("hardware") || normalized.includes("peripheral")) {
    return <Cpu className={className} style={{ color: "#F59E0B" }} aria-hidden="true" />;
  }

  // Python — Official Blue (#3776AB) & Yellow (#FFD43B)
  if (normalized.includes("python")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.91 2C6.9 2 7.21 4.18 7.21 4.18L7.22 6.44H12V7.19H5.16S2 6.83 2 11.84c0 5 2.76 4.82 2.76 4.82h1.64v-2.31s-.09-2.76 2.71-2.76h4.66s2.61.04 2.61-2.55V4.74S16.92 2 11.91 2zM9.34 3.52a.78.78 0 110 1.56.78.78 0 010-1.56z"
          fill="#3776AB"
        />
        <path
          d="M12.09 22c5.01 0 4.7-2.18 4.7-2.18l-.01-2.26H12v-.75h6.84s3.16.36 3.16-4.65c0-5.01-2.76-4.82-2.76-4.82h-1.64v2.31s.09 2.76-2.71 2.76H10.23s-2.61-.04-2.61 2.55v4.3s-.54 2.74 4.47 2.74zm2.57-1.52a.78.78 0 110-1.56.78.78 0 010 1.56z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  // Flutter — Official 3-Tone Sky/Mid/Deep Blue
  if (normalized.includes("flutter")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14.31 2L5 11.31l2.83 2.83L19.97 2h-5.66z" fill="#54C5F8" />
        <path
          d="M14.31 11.66L8.8 17.17l2.83 2.83 2.68-2.68 5.66 5.68h5.66l-8.5-8.5-2.82-2.84z"
          fill="#29B6F6"
        />
        <path d="M11.63 14.34l2.68-2.68 2.83 2.83-2.68 2.68z" fill="#01579B" />
      </svg>
    );
  }

  // Laravel — Official Crimson Red (#FF2D20)
  if (normalized.includes("laravel")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#FF2D20" aria-hidden="true">
        <path d="M23.639 5.215L12.36.035a.87.87 0 0 0-.72 0L.361 5.215a.87.87 0 0 0-.361.76v12.05a.87.87 0 0 0 .361.76l11.279 5.18a.87.87 0 0 0 .72 0l11.279-5.18a.87.87 0 0 0 .361-.76V5.975a.87.87 0 0 0-.361-.76zm-12.039 16.59-10.039-4.61V6.92l10.039 4.61v10.275zm.76-11.025L2.571 6.27 12 1.94l9.429 4.33-9.789 4.51zm9.279 6.415-10.039 4.61V11.53l10.039-4.61v10.27z" />
      </svg>
    );
  }

  // Tailwind CSS — Official Sky Cyan (#38BDF8)
  if (normalized.includes("tailwind")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#38BDF8" aria-hidden="true">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    );
  }

  // AI Knowledge & Agents — Violet-to-Cyan Sparkle Gradient
  if (normalized.includes("ai") || normalized.includes("agent")) {
    const gradId = `ai-grad-${uid.replace(/:/g, "")}`;
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path
          d="M12 2l2.35 6.65L21 11l-6.65 2.35L12 20l-2.35-6.65L3 11l6.65-2.35L12 2z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M19 2l.75 2.25L22 5l-2.25.75L19 8l-.75-2.25L16 5l2.25-.75L19 2z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  // Microsoft Office — Official 4-Tile Microsoft Brand Colors
  if (normalized.includes("office") || normalized.includes("microsoft")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="9.2" height="9.2" rx="1.4" fill="#F25022" />
        <rect x="12.8" y="2" width="9.2" height="9.2" rx="1.4" fill="#7FBA00" />
        <rect x="2" y="12.8" width="9.2" height="9.2" rx="1.4" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1.4" fill="#FFB900" />
      </svg>
    );
  }

  // Adobe Premiere Pro — Official #00005B + #9999FF
  if (normalized.includes("premiere")) {
    return (
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#9999FF]/70 bg-[#00005B] font-sans text-[9.5px] font-extrabold leading-none tracking-tight text-[#9999FF]"
        aria-hidden="true"
      >
        Pr
      </span>
    );
  }

  // Adobe After Effects — Official #00005B + #D291FF
  if (normalized.includes("after effects")) {
    return (
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#D291FF]/70 bg-[#00005B] font-sans text-[9.5px] font-extrabold leading-none tracking-tight text-[#D291FF]"
        aria-hidden="true"
      >
        Ae
      </span>
    );
  }

  // Adobe Lightroom — Official #001E36 + #31A8FF
  if (normalized.includes("lightroom")) {
    return (
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#31A8FF]/70 bg-[#001E36] font-sans text-[9.5px] font-extrabold leading-none tracking-tight text-[#31A8FF]"
        aria-hidden="true"
      >
        Lr
      </span>
    );
  }

  // Adobe Photoshop — Official #001E36 + #31A8FF
  if (normalized.includes("photoshop")) {
    return (
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-[5px] border border-[#31A8FF]/70 bg-[#001E36] font-sans text-[9.5px] font-extrabold leading-none tracking-tight text-[#31A8FF]"
        aria-hidden="true"
      >
        Ps
      </span>
    );
  }

  // Videography — Cinema REC Rose-Red
  if (normalized.includes("videograph") || normalized.includes("video")) {
    return <Video className={className} style={{ color: "#F43F5E" }} aria-hidden="true" />;
  }

  // Photography — Optical Cyan
  if (normalized.includes("photograph") || normalized.includes("foto")) {
    return <Camera className={className} style={{ color: "#06B6D4" }} aria-hidden="true" />;
  }

  // Fallback icon
  return <span className="size-2 rounded-full bg-paper/60" aria-hidden="true" />;
}
