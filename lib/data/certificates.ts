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
  certificateImages?: ActivityPhoto[];
  activityImages?: ActivityPhoto[];
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "award-asta-2026",
    slug: "asta-2026-ekraf",
    title: "3rd Place Winner - ASTA (Aktivasi Startup Indonesia) 2026",
    issuer: "Kementerian Ekonomi Kreatif (EKRAF)",
    year: "Oct 2026",
    category: "Award",
    summary:
      "3rd place for developing and pitching RERASA, a B2B food rescue and profit recovery platform for the HORECA sector.",
    details:
      "Awarded 3rd Place for developing and pitching RERASA, a B2B food rescue and profit recovery platform designed to help the HORECA (Hotel, Restaurant, and Cafe) sector transform daily food surplus into tangible cash flow while reducing carbon footprint.",
    highlights: [
      "Business model validation: spearheaded the B2B profit recovery strategy, demonstrating high ROI for partners against Indonesia's Rp 551 trillion annual economic loss due to food waste",
      "Pitch deck & data visualization: designed data-driven motion graphics visualizing financial metrics, 3-month growth projections, and ESG impact",
      "MVP UI/UX design: prototyped the Partner Portal dashboard tracking transaction volumes, recovered revenue (GMV), and prevented organic waste (CO2 reduction)",
    ],
    skills: ["Product Development", "Business Model Validation", "Pitching", "UI/UX Design"],
    activityImages: [
      {
        src: "/activities/asta-2026-para-juara.jpg",
        caption: "Foto bareng para juara ASTA 2026 di Grage Mall Cirebon",
      },
      {
        src: "/activities/asta-2026-panggung.jpg",
        caption: "Foto bareng di panggung IDE.IND bersama Kementerian Ekonomi Kreatif (EKRAF)",
      },
    ],
  },
  {
    id: "award-ficpactcup",
    slug: "ficpactcup-web-development",
    title: "2nd Place Winner - Ficpactcup Web Development Competition",
    issuer: "FILKOM Soegijapranata University",
    year: "Apr 2026",
    category: "Award",
    url: "https://smartseum.vercel.app/",
    summary:
      "2nd place for developing SmartSeum, an interactive digital museum platform. Associated with Universitas Muhammadiyah Cirebon.",
    details:
      "Awarded 2nd Place for developing SmartSeum, an interactive digital museum platform designed to transform traditional museum visits into a highly engaging and accessible learning experience. Associated with Universitas Muhammadiyah Cirebon.",
    highlights: [
      "Interactive QR integration: visitors scan QR codes near historical objects for instant educational content and interactive 3D artwork visualizations",
      "UX design structured for accessibility across all ages",
      "Built with Next.js, Drizzle, and Cloudinary for fast loading and seamless mobile responsiveness inside museum environments",
    ],
    skills: ["Next.js", "Drizzle", "Cloudinary", "UX Design"],
    certificateImage: "/certificates/ficpactcup-rizqi-noor-fauzan.jpg",
    certificateImages: [
      {
        src: "/certificates/ficpactcup-tim-bebas-jan.jpg",
        caption:
          "Sertifikat Pemenang Juara 2 Web Development (Mahasiswa) — Tim Bebas Jan, Ficpactcup FILKOM Soegijapranata University",
      },
    ],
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
