import type { Localized } from "@/lib/i18n";

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  label: string;
  caption: Localized;
  skills: Skill[];
}

/** Levels are normalized from the source CV: Beginner → 2, Intermediate → 3, Advanced → 4. */
export const skillGroups: SkillGroup[] = [
  {
    id: "it",
    label: "Information Technology",
    caption: {
      id: "Membangun aplikasi, basis data, dan pengolahan data yang rapi.",
      en: "Building applications, databases, and well-structured data workflows.",
    },
    skills: [
      { name: "Python", level: 3 },
      { name: "Laravel", level: 3 },
      { name: "Flutter", level: 3 },
      { name: "MySQL", level: 3 },
      { name: "Tailwind CSS", level: 3 },
      { name: "AI Knowledge & Agents", level: 3 },
      { name: "Microsoft Excel", level: 3 },
      { name: "Microsoft Office", level: 3 },
    ],
  },
  {
    id: "it_support",
    label: "IT Support & Systems",
    caption: {
      id: "Pemeliharaan perangkat, penyiapan sistem, dan penanganan kendala teknis.",
      en: "Device maintenance, system setup, and hands-on technical troubleshooting.",
    },
    skills: [
      { name: "IT Support & Troubleshooting", level: 3 },
      { name: "Windows & System Setup", level: 3 },
    ],
  },
  {
    id: "multimedia",
    label: "Multimedia",
    caption: {
      id: "Merancang cerita visual dari pengambilan gambar sampai penyuntingan akhir.",
      en: "Crafting visual stories from capture to final edit.",
    },
    skills: [
      { name: "Adobe Premiere Pro", level: 4 },
      { name: "Adobe After Effects", level: 3 },
      { name: "Adobe Photoshop", level: 2 },
      { name: "Adobe Lightroom", level: 3 },
      { name: "Videography", level: 4 },
      { name: "Photography", level: 3 },
    ],
  },
];
