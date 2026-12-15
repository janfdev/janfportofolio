import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { CERTIFICATES_DATA } from "@/lib/data/certificates";
import { DATA } from "@/lib/data/resume";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";
import { MediaLightboxGallery } from "@/components/design-engineer/MediaLightboxGallery";
import { Badge } from "@/components/badge";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CERTIFICATES_DATA.map((item) => ({
    slug: item.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = CERTIFICATES_DATA.find((c) => c.slug === slug);

  if (!item) {
    return {
      title: "Award Not Found",
    };
  }

  return {
    title: item.year ? `${item.title} (${item.year})` : item.title,
    description: item.summary,
    openGraph: {
      title: `${item.title} | ${DATA.name}`,
      description: item.summary,
    },
  };
}

export default async function AwardDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const idx = CERTIFICATES_DATA.findIndex((c) => c.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const item = CERTIFICATES_DATA[idx];
  const isAward = item.category === "Award";
  const sameCategoryItems = CERTIFICATES_DATA.filter(
    (c) => c.category === item.category
  );
  const categoryIdx = sameCategoryItems.findIndex((c) => c.slug === slug);
  const prevItem = categoryIdx > 0 ? sameCategoryItems[categoryIdx - 1] : null;
  const nextItem =
    categoryIdx < sameCategoryItems.length - 1
      ? sameCategoryItems[categoryIdx + 1]
      : null;

  const certificatePhotos = [
    ...(item.certificateImage
      ? [
          {
            src: item.certificateImage,
            caption: item.year
              ? `${item.title} (${item.issuer}, ${item.year})`
              : `${item.title} (${item.issuer})`,
            alt: `Certificate image for ${item.title}`,
          },
        ]
      : []),
    ...(item.certificateImages ?? []).map((photo) => ({
      src: photo.src,
      caption: photo.caption,
      alt: photo.caption,
    })),
  ];

  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />

      <div className="mb-8">
        <Link
          href={isAward ? "/#awards" : "/#certificates"}
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors px-3 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)]"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{isAward ? "Back to Awards" : "Back to Certificates"}</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4 pb-8 border-b border-[var(--color-border)]">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            tone={isAward ? "primary" : "neutral"}
            outline
            icon={
              isAward ? (
                <Award aria-hidden="true" />
              ) : (
                <ShieldCheck aria-hidden="true" />
              )
            }
          >
            {item.category}
          </Badge>

          <span className="text-[12px] font-mono text-[var(--color-fg-secondary)]">
            {item.year}
          </span>

          {item.credentialId && (
            <span className="text-[11px] font-mono text-[var(--color-fg-secondary)] bg-[var(--color-bg-subtle)] px-2 py-0.5 rounded-md border border-[var(--color-border)]">
              ID: {item.credentialId}
            </span>
          )}
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--color-fg)] leading-[1.2]">
          {item.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[15px] font-medium text-[var(--color-fg-secondary)]">
            Issued by <span className="text-[var(--color-fg)]">{item.issuer}</span>
          </p>

          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3.5 py-1.5 text-[12px] font-mono font-medium text-[var(--color-fg)] hover:border-[var(--color-border-strong)] transition-colors"
            >
              <span>Verify Credential</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <div className="space-y-10 py-8">
        {/* Overview */}
        <section className="space-y-3">
          <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
            Overview
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--color-fg)]/90">
            {item.details}
          </p>
        </section>

        {/* Key Highlights */}
        {item.highlights && item.highlights.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
              Key Highlights
            </h2>
            <ul className="space-y-2.5">
              {item.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] text-[var(--color-fg-secondary)] leading-relaxed"
                >
                  <CheckCircle2
                    className="size-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Skills Validated */}
        {item.skills && item.skills.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
              Skills & Scope
            </h2>
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[12px] font-mono text-[var(--color-fg)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Foto Sertifikat */}
        <MediaLightboxGallery
          title="Foto Sertifikat"
          aspect="certificate"
          items={certificatePhotos}
          emptyHint={`Belum ada foto sertifikat untuk "${item.title}". Simpan file gambar ke public/certificates/ lalu isi properti certificateImage di lib/data/certificates.ts.`}
        />

        {/* Foto Kegiatan */}
        <MediaLightboxGallery
          title="Foto Kegiatan"
          aspect="activity"
          items={item.activityImages}
          emptyHint="Belum ada foto dokumentasi kegiatan. Simpan file foto ke public/activities/ lalu tambahkan ke activityImages di lib/data/certificates.ts."
        />
      </div>

      {/* Previous / Next Navigation */}
      <section
        aria-label="Adjacent awards"
        className="pt-8 border-t border-[var(--color-border)]"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevItem ? (
            <Link
              href={`/awards/${prevItem.slug}`}
              className="group flex flex-col items-start p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] transition-colors sm:max-w-[48%]"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-fg-secondary)] group-hover:text-[var(--color-fg)]">
                <ArrowLeft className="size-3" aria-hidden="true" />
                <span>Previous</span>
              </span>
              <span className="text-[13px] font-medium text-[var(--color-fg)] mt-0.5 line-clamp-1">
                {prevItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextItem ? (
            <Link
              href={`/awards/${nextItem.slug}`}
              className="group flex flex-col items-end p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] transition-colors text-right sm:max-w-[48%]"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-fg-secondary)] group-hover:text-[var(--color-fg)]">
                <span>Next</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
              <span className="text-[13px] font-medium text-[var(--color-fg)] mt-0.5 line-clamp-1">
                {nextItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
