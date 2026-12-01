import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";
import { MediaLightboxGallery } from "@/components/design-engineer/MediaLightboxGallery";
import { Badge } from "@/components/badge";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DATA.work.map((item) => ({
    slug: item.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = DATA.work.find((w) => w.slug === slug);

  if (!item) {
    return {
      title: "Experience Not Found",
    };
  }

  return {
    title: `${item.title} at ${item.company}`,
    description: item.summary,
    openGraph: {
      title: `${item.title} at ${item.company} | ${DATA.name}`,
      description: item.summary,
    },
  };
}

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const idx = DATA.work.findIndex((w) => w.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const item = DATA.work[idx];
  const prevItem = idx > 0 ? DATA.work[idx - 1] : null;
  const nextItem = idx < DATA.work.length - 1 ? DATA.work[idx + 1] : null;
  const isCurrent = item.end.toLowerCase() === "present";

  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />

      <div className="mb-8">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors px-3 py-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)]"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>Back to Experience</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-4 pb-8 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-3.5">
          <div className="relative size-12 shrink-0 rounded-[14px] overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
            <Image
              src={item.logoUrl}
              alt={item.company}
              fill
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[12px] font-mono text-[var(--color-fg-secondary)]">
                {item.start} - {item.end}
              </span>
              {isCurrent && (
                <Badge tone="success" outline dot size="sm">
                  current
                </Badge>
              )}
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--color-fg)] leading-[1.2] mt-0.5">
              {item.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-[var(--color-fg-secondary)]">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--color-fg)] hover:underline inline-flex items-center gap-1"
          >
            <span>{item.company}</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" aria-hidden="true" />
            <span>{item.location}</span>
          </span>
        </div>
      </header>

      <div className="space-y-10 py-8">
        {/* Role Overview */}
        <section className="space-y-3">
          <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
            Role & Responsibilities
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--color-fg)]/90 whitespace-pre-line">
            {item.description.trim()}
          </p>
        </section>

        {/* Key Contributions */}
        {item.highlights && item.highlights.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
              Key Contributions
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

        {/* Stack Used */}
        {item.techStack && item.techStack.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[12px] font-mono text-[var(--color-fg)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Foto Kegiatan */}
        <MediaLightboxGallery
          title="Foto Kegiatan"
          aspect="activity"
          items={item.activityImages}
          emptyHint={`Belum ada foto kegiatan di ${item.company}. Simpan foto ke public/activities/ lalu tambahkan ke activityImages pada entry "${item.slug}" di lib/data/resume.tsx.`}
        />
      </div>

      {/* Previous / Next Experience Navigation */}
      <section
        aria-label="Adjacent experience"
        className="pt-8 border-t border-[var(--color-border)]"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {prevItem ? (
            <Link
              href={`/experience/${prevItem.slug}`}
              className="group flex flex-col items-start p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] transition-colors sm:max-w-[48%]"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-fg-secondary)] group-hover:text-[var(--color-fg)]">
                <ArrowLeft className="size-3" aria-hidden="true" />
                <span>Previous Role</span>
              </span>
              <span className="text-[13px] font-medium text-[var(--color-fg)] mt-0.5 line-clamp-1">
                {prevItem.company} - {prevItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextItem ? (
            <Link
              href={`/experience/${nextItem.slug}`}
              className="group flex flex-col items-end p-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] transition-colors text-right sm:max-w-[48%]"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-fg-secondary)] group-hover:text-[var(--color-fg)]">
                <span>Next Role</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
              <span className="text-[13px] font-medium text-[var(--color-fg)] mt-0.5 line-clamp-1">
                {nextItem.company} - {nextItem.title}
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
