import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { getProjectTechStack } from "@/lib/data/tech-icons";
import { Metadata } from "next";
import { ProjectDetailMotion } from "@/components/project-detail-motion";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";
import { Badge } from "@/components/badge";
import { ExpandingGallery } from "@/components/expanding-gallery";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DATA.projects.map((project) => ({
    slug: project.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} - Case Study & Architecture`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${DATA.name}`,
      description: project.description,
      images: [{ url: project.imageUrl }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = DATA.projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = DATA.projects[projectIndex];
  const prevProject = projectIndex > 0 ? DATA.projects[projectIndex - 1] : null;
  const nextProject = projectIndex < DATA.projects.length - 1 ? DATA.projects[projectIndex + 1] : null;
  const techStack = getProjectTechStack(project.tags, project.tagsIcon);

  const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
    smartseum: { width: 1884, height: 941 },
    quavity: { width: 1919, height: 985 },
    "api-public": { width: 1915, height: 981 },
    reciverse: { width: 1909, height: 891 },
    "nota-wota": { width: 1876, height: 980 },
  };
  const imageDimensions = IMAGE_DIMENSIONS[project.slug] ?? { width: 1920, height: 1080 };

  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />
      <ProjectDetailMotion>
        {/* Top Breadcrumb & Back Navigation */}
        <div className="mb-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full border border-border/60 bg-muted/20 hover:bg-muted/50"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Work</span>
          </Link>
        </div>

        {/* Project Header */}
        <header className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary" outline>
              {project.category}
            </Badge>
            <span className="text-xs text-[var(--color-fg-secondary)] font-mono px-2.5 py-0.5 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border)]">
              {project.year}
            </span>
            <span className="text-xs text-[var(--color-fg-secondary)] font-mono px-2.5 py-0.5 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border)]">
              Role: {project.role}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-[-0.02em] text-foreground leading-[1.15]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-sm"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="size-4" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/80 bg-card font-semibold text-xs sm:text-sm text-foreground hover:bg-muted/50 transition-colors shadow-sm"
              >
                <Github className="size-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero Image Showcase with Hairline ExpandingGallery */}
        <section className="mb-12">
          <ExpandingGallery
            label={`${project.title} showcase`}
            images={[
              {
                id: project.slug,
                src: project.imageUrl,
                alt: `${project.title} screenshot`,
                title: project.title,
                description: project.overview,
                width: imageDimensions.width,
                height: imageDimensions.height,
                meta: `${project.year} / ${project.category}`,
              },
            ]}
          />
        </section>

        {/* Full Case Study Sections */}
        <section className="mb-14 space-y-10">
          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h2 className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-widest mb-3">
                Key Metrics & Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]"
                  >
                    <p className="text-xs text-muted-foreground font-medium mb-1">
                      {metric.label}
                    </p>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-[var(--color-fg-secondary)]">
                <span className="size-1.5 rounded-full bg-[var(--color-fg)]" aria-hidden="true" />
                Problem Statement
              </div>
              <h3 className="text-base font-semibold text-foreground">
                Challenge & Context
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-[var(--color-fg)]">
                <span className="size-1.5 rounded-full bg-[var(--color-fg)]" aria-hidden="true" />
                Engineering Solution
              </div>
              <h3 className="text-base font-semibold text-foreground">
                Technical Strategy
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] space-y-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-[var(--color-fg-secondary)]">
                <Layers className="size-3.5" aria-hidden="true" />
                System Architecture
              </div>
              <h2 className="text-xl font-semibold text-foreground">
                Technical Implementation Highlights
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.overview}
              </p>
            </div>

            <ul className="space-y-3 pt-2 border-t border-[var(--color-border)]">
              {project.architectureHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2
                    className="size-4 text-[var(--color-fg)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-foreground/90 leading-snug">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-widest mb-1.5">
                Technologies Used
              </h2>
              <p className="text-sm text-muted-foreground">
                Core frameworks, runtimes, databases, and services powering {project.title}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {techStack.map((tech) => (
                <span
                  key={tech.key}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-xs font-mono font-medium text-foreground hover:border-[var(--color-border-strong)] transition-colors"
                >
                  {tech.src && (
                    <Image
                      src={tech.src}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      aria-hidden="true"
                      className={`size-4 shrink-0 object-contain${tech.invertInLight ? " invert dark:invert-0" : ""}${tech.invertInDark ? " dark:invert" : ""}${tech.rounded ? " rounded-[3px]" : ""}`}
                    />
                  )}
                  <span>{tech.label}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Previous / Next Project Navigation Bar */}
        <section aria-label="Adjacent projects" className="pt-8 border-t border-border/60">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col items-start w-full sm:w-auto p-4 rounded-xl border border-border/40 hover:border-border bg-card/30 hover:bg-card/60 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground group-hover:text-foreground">
                  <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-1" />
                  <span>Previous Project</span>
                </span>
                <span className="text-sm font-bold text-foreground mt-0.5">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col items-end w-full sm:w-auto p-4 rounded-xl border border-border/40 hover:border-border bg-card/30 hover:bg-card/60 transition-colors text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground group-hover:text-foreground">
                  <span>Next Project</span>
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="text-sm font-bold text-foreground mt-0.5">
                  {nextProject.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </section>
      </ProjectDetailMotion>
      <Footer />
    </main>
  );
}
