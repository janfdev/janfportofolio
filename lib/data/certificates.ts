/**
 * Data sertifikat & penghargaan asli (terverifikasi dari profil LinkedIn
 * dan keterangan pemilik, 15 Des 2026). Entri dummy lama sudah dihapus.
 * Untuk menambahkan foto sertifikat dan foto kegiatan asli:
 * 1. Simpan gambar (.png / .jpg / .webp) ke `public/certificates/` atau `public/activities/`.
 * 2. Isi `certificateImage: "/certificates/nama-file.png"` dan/atau `activityImages: [{ src: "/activities/foto.jpg", caption: "..." }]`.
 */
export interface ActivityPhoto {
  src: string;
  caption: string;
}

export interface CertificateItem {
  id: string;
  slug: string;
  title: string;
  issuer: string;
  /** Tahun terbit; kosongkan bila belum terkonfirmasi — jangan dikarang. */
  year: string;
  category: "Award" | "Certificate";
  credentialId?: string;
  url?: string;
  summary: string;
  details: string;
  highlights?: string[];
  skills?: string[];
  certificateImage?: string;
  activityImages?: ActivityPhoto[];
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "award-asta-2026",
    slug: "asta-2026-ekraf",
    title: "3rd Place Winner - ASTA 2026",
    issuer: "EKRAF / Kementerian Ekonomi Kreatif",
    year: "2026",
    category: "Award",
    summary:
      "3rd place at ASTA 2026 (EKRAF) with RERASA, a B2B food-rescue platform for hotels, restaurants, and cafés.",
    details:
      "Awarded 3rd place at ASTA 2026, a national startup competition organized by EKRAF (Kementerian Ekonomi Kreatif), for RERASA — a B2B food-rescue platform built and presented with the team.",
    highlights: [
      "Built and presented the RERASA product to the judging panel",
      "National startup competition under EKRAF",
    ],
    skills: ["Product Development", "Web Development", "Pitching"],
  },
  {
    id: "award-ficpactcup",
    slug: "ficpactcup-web-development",
    title: "2nd Place Winner - Ficpactcup Web Development Competition",
    issuer: "Ficpactcup",
    year: "",
    category: "Award",
    url: "https://smartseum.vercel.app/",
    summary:
      "2nd place at the Ficpactcup Web Development Competition with SmartSeum, a 3D smart museum platform.",
    details:
      "Awarded 2nd place at the Ficpactcup Web Development Competition for SmartSeum, a smart museum platform with high-fidelity 3D artifact models, in-browser WebAR, QR scanning, and interactive audio guides.",
    highlights: [
      "3D artifact models explorable directly in the browser",
      "WebAR experience without installing an app, plus QR-triggered audio guides",
    ],
    skills: ["Web Development", "3D / WebAR", "Frontend"],
  },
  {
    id: "cert-bnsp-junior-web-developer",
    slug: "bnsp-junior-web-developer",
    title: "Junior Web Developer",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "2024",
    category: "Certificate",
    summary:
      "National competency certification as a Junior Web Developer, earned through the VSGA Digital Talent Scholarship assessment.",
    details:
      "BNSP national competency certification earned through the Vocational School Graduate Academy (VSGA), part of the Digital Talent Scholarship program. The training focused on building websites with PHP; for the final competency assessment, built a PHP tourism website and presented it to a certified assessor.",
    highlights: [
      "Final assessment: PHP tourism website presented to a certified assessor",
      "VSGA / Digital Talent Scholarship, Jun–Sep 2024",
    ],
    skills: ["PHP", "Web Development"],
  },
];
