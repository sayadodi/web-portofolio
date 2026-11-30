import type { Localized } from "@/lib/i18n";

export interface SocialLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: Localized;
}

export const site = {
  /** Full legal name, used in the About section and the footer. */
  name: "Dodi Dwi Riskianto",
  /** Short name shown in the UI. */
  shortName: "Dodi",
  /** Wordmark used in the footer. */
  brand: "DODI",
  role: {
    id: "Teknologi Informasi & Multimedia",
    en: "Information Technology & Multimedia",
  } satisfies Localized,
  greeting: {
    id: "Halo, saya Dodi Dwi Riskianto.",
    en: "Hi, I'm Dodi Dwi Riskianto.",
  } satisfies Localized,
  tagline: {
    id: "Lulusan S1 Teknik Informatika yang berfokus pada pengembangan aplikasi, pengolahan data, dukungan teknis, dan produksi multimedia.",
    en: "Informatics Engineering graduate focused on application development, data processing, technical support, and multimedia production.",
  } satisfies Localized,
  intro: {
    id: "Lulusan S1 Teknik Informatika yang menyukai dunia pengembangan aplikasi web & mobile, pengolahan data, dukungan teknis, serta produksi konten multimedia. Terbiasa bekerja secara rapi, terstruktur, dan terus belajar hal baru.",
    en: "An Informatics Engineering graduate interested in web & mobile development, data processing, technical support, and multimedia production. Comfortable working methodically, staying detail-oriented, and continuously learning.",
  } satisfies Localized,
  location: {
    id: "Probolinggo, Jawa Timur",
    en: "Probolinggo, East Java, Indonesia",
  } satisfies Localized,
  siteUrl: "https://dodi-portofolio-gilt.vercel.app",
  email: "dwidr07@gmail.com",
  phone: "082230862810",
  whatsappUrl: "https://wa.me/6282230862810",
  linkedinUrl: "https://www.linkedin.com/in/dodi-dwi-riskianto/",
  githubUrl: "https://github.com/sayadodi",
  socials: [
    { label: "WhatsApp", href: "https://wa.me/6282230862810" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dodi-dwi-riskianto/" },
    { label: "GitHub", href: "https://github.com/sayadodi" },
  ] satisfies SocialLink[],
  stats: [
    { value: "13", label: { id: "Proyek", en: "Projects" } },
    { value: "3+", label: { id: "Tahun", en: "Years" } },
    { value: "16", label: { id: "Keahlian", en: "Skills" } },
  ] satisfies Stat[],
} as const;
