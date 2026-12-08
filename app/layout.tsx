import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { TooltipProvider } from "../components/ui/tooltip";
import { SmoothCursor } from "../components/ui/smooth-cursor";
import { cn } from "../lib/utils";
import {
  Plus_Jakarta_Sans as FontSans,
  Newsreader as FontSerif,
  IBM_Plex_Mono as FontMono,
} from "next/font/google";
import { DATA } from "../lib/data/resume";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const fontSerif = FontSerif({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | Software Engineer & Fullstack Developer`,
    template: `%s | ${DATA.name}`
  },
  description:
    "Portfolio Rizqi Noor Fauzan (janfdev), Software Engineer & Fullstack Developer di Cirebon, Indonesia. Fullstack Developer di Raxza Global Technology, 2x award winner (3rd Place ASTA 2026 EKRAF & 2nd Place Ficpactcup Web Dev), BNSP Certified. Membangun aplikasi web end-to-end dengan Next.js, NestJS, dan PostgreSQL.",
  keywords: [
    "Rizqi Noor Fauzan",
    "janfdev",
    "Software Engineer Indonesia",
    "Fullstack Developer Cirebon",
    "Next.js Developer",
    "NestJS",
    "PostgreSQL",
    "Portfolio Developer Indonesia"
  ],
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  publisher: DATA.name,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: `${DATA.name} | Software Engineer & Fullstack Developer`,
    description:
      "Software Engineer & Fullstack Developer di Raxza Global Technology. Lihat case study Smartseum, Library UMC, dan GWS CareFlow, plus penghargaan ASTA 2026 (EKRAF) dan Ficpactcup.",
    url: DATA.url,
    siteName: `${DATA.name} Portfolio`,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${DATA.name} - Fullstack Developer`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${DATA.name} | Software Engineer & Fullstack Developer`,
    description:
      "Portfolio, case study (Smartseum, Library UMC, API Public), pengalaman di Raxza Global Technology, dan penghargaan ASTA 2026 & Ficpactcup.",
    images: ["/og.png"],
    creator: "@janfdev"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ]
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="!scroll-smooth">
      <body
        className={cn(
          "antialiased min-h-screen bg-background font-sans",
          fontSans.variable,
          fontSerif.variable,
          fontMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <TooltipProvider delayDuration={0}>
            <SmoothCursor />
            {children}
          </TooltipProvider>
        </ThemeProvider>

        {/* Structured Data (Schema.org JSON-LD for Search Engines) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: DATA.name,
              url: DATA.url,
              image: `${DATA.url}/profiless.png`,
              sameAs: [
                DATA.contact.social.GitHub.url,
                DATA.contact.social.LinkedIn.url
              ],
              jobTitle: "Software Engineer & Fullstack Developer",
              worksFor: {
                "@type": "Organization",
                name: "Raxza Global Technology"
              },
              knowsAbout: [
                "Next.js",
                "React",
                "TypeScript",
                "Autonomous AI Agents",
                "NestJS",
                "PostgreSQL"
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
