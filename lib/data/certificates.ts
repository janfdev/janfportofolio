/**
 * Data sertifikat & penghargaan.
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
    id: "cert-asta-2026",
    slug: "asta-2026-ekraf",
    title: "3rd Place Winner - ASTA 2026",
    issuer: "EKRAF / Kementerian Ekonomi Kreatif",
    year: "2026",
    category: "Award",
    summary:
      "3rd place at ASTA 2026 (EKRAF) with RERASA, a startup product built and presented with the team.",
    details:
      "Awarded 3rd place at ASTA 2026, organized by EKRAF (Kementerian Ekonomi Kreatif), for RERASA. Also a 2nd Place winner at the Ficpactcup Web Development Competition with SmartSeum.",
    highlights: [
      "Built and presented the RERASA product to the judging panel",
      "2nd Place - Ficpactcup Web Development Competition (SmartSeum)",
    ],
    skills: ["Product Development", "Web Development", "Pitching"],
  },
  {
    id: "cert-1",
    slug: "national-web-innovation-hackathon",
    title: "1st Place Winner - National Web Innovation Hackathon",
    issuer: "TechFest / Indonesian Developer Community",
    year: "2024",
    category: "Award",
    credentialId: "AWARD-HCK-2024-01",
    url: "https://github.com/janfdev",
    summary:
      "1st place for real-time web architecture with AI retrieval and resilient database design.",
    details:
      "Awarded 1st place for architecting high-performance real-time web solutions with autonomous AI retrieval and resilient PostgreSQL database design under rapid hackathon delivery constraints.",
    highlights: [
      "Architected end-to-end Next.js frontend and type-safe backend pipeline",
      "Integrated streaming AI context retrieval with strict schema validation",
      "Presented live system architecture and working prototype to judging panel",
    ],
    skills: ["Next.js", "TypeScript", "PostgreSQL", "AI Retrieval"],
  },
  {
    id: "cert-2",
    slug: "dicoding-fullstack-web-developer",
    title: "Certified Fullstack Web Developer",
    issuer: "Dicoding Indonesia",
    year: "2024",
    category: "Certificate",
    credentialId: "DCD-FSW-98214",
    url: "https://www.dicoding.com/",
    summary:
      "Fullstack certification covering modern frontend, RESTful APIs, databases, and deployment.",
    details:
      "Comprehensive certification covering modern frontend architecture, RESTful API engineering, SQL/NoSQL database modeling, automated testing, and cloud deployment.",
    highlights: [
      "Built modular RESTful services with input validation and auth boundaries",
      "Designed relational and document database schemas with migration workflows",
      "Passed final capstone code review and production readiness audit",
    ],
    skills: ["React", "Node.js", "REST API", "SQL", "Deployment"],
  },
  {
    id: "cert-3",
    slug: "cloud-infrastructure-backend",
    title: "Cloud Infrastructure & Backend Specialization",
    issuer: "Google Cloud Skills / Dicoding",
    year: "2024",
    category: "Certificate",
    credentialId: "GCP-BE-44129",
    url: "https://cloud.google.com/",
    summary:
      "Specialization in containerized microservices, database indexing, and API gateways.",
    details:
      "Specialization in architecting containerized microservices, serverless compute workflows, relational database indexing, and low-latency API gateways.",
    highlights: [
      "Configured containerized runtime environments and health checks",
      "Applied database indexing and query optimization for backend endpoints",
      "Implemented rate limiting, CORS policies, and security headers",
    ],
    skills: ["Docker", "Cloud Architecture", "PostgreSQL", "API Gateway"],
  },
  {
    id: "cert-4",
    slug: "ai-engineer-llm-orchestration",
    title: "AI Engineer: Prompting & LLM Agent Orchestration",
    issuer: "Digital Hero Academy",
    year: "2024",
    category: "Certificate",
    credentialId: "DHA-AI-7721",
    url: "https://digitalhero.id",
    summary:
      "Integrating LLM APIs, tool calling, speech-to-text workflows, and multi-agent pipelines.",
    details:
      "Advanced certification in integrating LLM APIs, structured function calling, speech-to-text pipelines, and multi-agent engineering workflows.",
    highlights: [
      "Implemented game prompting and speech-to-text API integrations",
      "Built deterministic tool-calling guardrails and structured JSON outputs",
      "Evaluated latency and fallback routing across multiple model providers",
    ],
    skills: ["LLM APIs", "Prompt Engineering", "Speech-to-Text", "AI Agents"],
  },
  {
    id: "cert-5",
    slug: "outstanding-informatics-researcher",
    title: "Outstanding Undergraduate Informatics Researcher",
    issuer: "Universitas Muhammadiyah Cirebon",
    year: "2023",
    category: "Award",
    credentialId: "UMC-AWD-2023",
    summary:
      "Recognized for engineering contributions to the University Library operational system.",
    details:
      "Recognized for research and development contributions toward modernizing the University Library operational workflows and transaction management platform.",
    highlights: [
      "Digitized daily library catalog management and circulation workflows",
      "Built maintainable fullstack modules tested directly in campus operations",
      "Collaborated with university stakeholders on usability and reliability",
    ],
    skills: ["Fullstack Development", "System Design", "Database Modeling"],
  },
];
