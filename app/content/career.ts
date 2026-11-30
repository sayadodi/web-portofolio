import type { Localized } from "@/lib/i18n";

export interface TimelineItem {
  period: Localized;
  title: Localized;
  org: Localized;
  roleType?: Localized;
  detail: Localized;
}

export interface EducationItem {
  period: Localized;
  title: Localized;
  org: Localized;
  detail?: Localized;
}

export const timeline: TimelineItem[] = [
  {
    period: { id: "2024 — 2026", en: "2024 — 2026" },
    title: { id: "VP of Content (Vice President of Content)", en: "VP of Content" },
    org: { id: "PMB Universitas Nurul Jadid", en: "Admissions Office (PMB) Universitas Nurul Jadid" },
    roleType: { id: "Organisasi & Kreatif", en: "Organization & Creative" },
    detail: {
      id: "Mengoordinasikan konsep dan produksi konten media promosi PMB, memimpin tim videografer dan editor, serta memproduksi video profil resmi PMB 2025 dan 2026.",
      en: "Coordinating creative concepts and media production for university admissions, leading videography and editing teams, and producing official PMB 2025 and 2026 profile videos.",
    },
  },
  {
    period: { id: "2022 — Sekarang", en: "2022 — Present" },
    title: {
      id: "Freelance Web Developer & Multimedia",
      en: "Freelance Web Developer & Multimedia",
    },
    org: { id: "Mandiri / Freelance", en: "Self-Employed / Freelance" },
    roleType: { id: "Proyek & Klien", en: "Projects & Clients" },
    detail: {
      id: "Membangun aplikasi berbasis web (seperti MBG DataReader Posyandu Desa Alastengah dan platform skrining kesehatan Glucova) serta mengerjakan produksi video profil lembaga, sekolah, dan dokumentasi kreatif.",
      en: "Building web-based applications (such as Posyandu Alastengah MBG DataReader and the Glucova health screening platform) alongside producing institutional profile videos and creative documentation.",
    },
  },
  {
    period: { id: "Agustus — September 2025", en: "Aug — Sep 2025" },
    title: { id: "Asisten Pengajar & Praktik Kerja Lapangan", en: "Teaching Assistant & Student Internship" },
    org: { id: "SMK Negeri 2 Kraksaan", en: "SMK Negeri 2 Kraksaan" },
    roleType: { id: "PKL & Asistensi Lab", en: "Internship & Lab Assistance" },
    detail: {
      id: "Menyelesaikan program PKL dengan predikat Baik. Mendampingi praktikum pemrograman mobile (Flutter), membantu penyiapan perangkat komputer laboratorium, penanganan kendala teknis (debugging), serta dokumentasi kegiatan.",
      en: "Completed academic internship with a 'Good' evaluation. Assisted mobile programming practicals (Flutter), helped prepare lab workstations, resolved technical issues, and documented activities.",
    },
  },
  {
    period: { id: "Februari — Juni 2024", en: "Feb — Jun 2024" },
    title: { id: "Peserta Program Kampus Mengajar Angkatan 7", en: "Campus Teaching Program Batch 7 Participant" },
    org: { id: "Kemendikbudristek & LPDP RI", en: "Ministry of Education & LPDP RI" },
    roleType: { id: "Program MBKM", en: "MBKM Program" },
    detail: {
      id: "Berpartisipasi dalam program nasional Kampus Merdeka untuk mendampingi penguatan literasi, numerasi, adaptasi pemanfaatan teknologi pembelajaran, serta penyiapan perangkat komputer sekolah.",
      en: "Participated in the national Merdeka Campus program supporting literacy, numeracy, classroom technology adoption, and school computer readiness.",
    },
  },
  {
    period: { id: "Januari — Mei 2021", en: "Jan — May 2021" },
    title: { id: "Staf Magang Data & TI", en: "Data & IT Intern" },
    org: { id: "Badan Pusat Statistik (BPS) Kabupaten Probolinggo", en: "BPS-Statistics Probolinggo Regency" },
    roleType: { id: "Magang Instansi", en: "Government Internship" },
    detail: {
      id: "Membantu proses entri, verifikasi, dan validasi data survei/sensus statistik serta pengolahan rekapitulasi laporan menggunakan spreadsheet (Excel). Turut mendukung operasional komputer kantor, printer, dan pencadangan dokumen harian.",
      en: "Assisted with data entry, verification, and validation for statistical census surveys alongside spreadsheet reporting. Also supported office computers, printers, and daily document backups.",
    },
  },
  {
    period: { id: "2023", en: "2023" },
    title: { id: "Anggota Tim Media & Publikasi PKM", en: "PKM Media & Publication Team Member" },
    org: { id: "Pengabdian Kepada Masyarakat (PKM) — LP3M Universitas Nurul Jadid", en: "Community Service (PKM) — LP3M Universitas Nurul Jadid" },
    roleType: { id: "Pengabdian Masyarakat", en: "Community Service" },
    detail: {
      id: "Bertanggung jawab atas dokumentasi visual, videografi, penyuntingan konten publikasi, serta perancangan materi poster edukasi PKM yang terdaftar Hak Cipta (HAKI) Kemenkumham RI.",
      en: "Handled visual documentation, videography, publication editing, and educational poster design for university community service programs registered with Kemenkumham RI copyright.",
    },
  },
];

export const educationList: EducationItem[] = [
  {
    period: { id: "2022 — 2026", en: "2022 — 2026" },
    title: { id: "S1 Teknik Informatika", en: "Bachelor of Informatics Engineering" },
    org: { id: "Universitas Nurul Jadid", en: "Nurul Jadid University" },
    detail: {
      id: "IPK 3.93/4.00. Fokus pada rekayasa perangkat lunak, pengolahan data & kecerdasan buatan (AI / Machine Learning), serta multimedia digital.",
      en: "GPA 3.93/4.00. Focused on software engineering, data processing & artificial intelligence (AI / Machine Learning), and digital multimedia.",
    },
  },
  {
    period: { id: "2019 — 2022", en: "2019 — 2022" },
    title: { id: "Rekayasa Perangkat Lunak (RPL)", en: "Software Engineering (Vocational)" },
    org: { id: "SMK Negeri 2 Kraksaan", en: "SMK Negeri 2 Kraksaan" },
    detail: {
      id: "Mempelajari dasar pemrograman, basis data, mengikuti LKS IT Software Solutions for Business, serta meraih sertifikasi kompetensi BNSP KKNI Level II RPL.",
      en: "Studied programming fundamentals and databases, participated in LKS IT Software Solutions for Business, and earned national BNSP KKNI Level II certification in Software Engineering.",
    },
  },
];

export const education = educationList[0];
