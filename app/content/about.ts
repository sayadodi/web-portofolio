import type { Localized } from "@/lib/i18n";

export interface Fact {
  label: Localized;
  value: Localized;
}

export const about = {
  eyebrow: { id: "Tentang", en: "About" } satisfies Localized,
  title: { id: "Logika dan estetika.", en: "Logic and aesthetics." } satisfies Localized,
  lead: {
    id: "Saya bergerak di bidang teknologi informasi dan multimedia — memadukan ketelitian teknis dalam membangun aplikasi serta mengolah data dengan kepekaan visual dalam berkarya.",
    en: "I work across information technology and multimedia — combining technical precision in building applications and handling data with visual sensibility in creative work.",
  } satisfies Localized,
  paragraphs: [
    {
      id: "Berlatar belakang S1 Teknik Informatika dan sertifikasi BNSP Rekayasa Perangkat Lunak, saya terbiasa membangun aplikasi berbasis web dan mobile, mengolah serta memvalidasi data secara teliti, hingga membantu penanganan kendala teknis perangkat maupun sistem.",
      en: "With a B.Sc. in Informatics Engineering and BNSP Software Engineering certification, I build web and mobile applications, process and validate data accurately, and assist with technical troubleshooting and system maintenance.",
    },
    {
      id: "Di sisi kreatif, saya juga aktif di bidang videografi, fotografi, dan penyuntingan video. Bagi saya, menggabungkan pola pikir yang terstruktur dengan kreativitas visual membantu menghasilkan karya yang fungsional, rapi, dan mudah dipahami.",
      en: "On the creative side, I stay active in videography, photography, and video editing. Combining structured problem-solving with visual creativity helps me deliver work that is functional, tidy, and easy to understand.",
    },
  ] satisfies Localized[],
  facts: [
    {
      label: { id: "Nama", en: "Name" },
      value: { id: "Dodi Dwi Riskianto", en: "Dodi Dwi Riskianto" },
    },
    {
      label: { id: "Bidang", en: "Focus" },
      value: {
        id: "Teknologi Informasi & Multimedia",
        en: "Information Technology & Multimedia",
      },
    },
    {
      label: { id: "Pendidikan", en: "Education" },
      value: {
        id: "S1 Teknik Informatika — Universitas Nurul Jadid",
        en: "B.Sc. Informatics Engineering — Nurul Jadid University",
      },
    },
    {
      label: { id: "Domisili", en: "Location" },
      value: { id: "Probolinggo, Jawa Timur", en: "Probolinggo, East Java" },
    },
  ] satisfies Fact[],
} as const;
