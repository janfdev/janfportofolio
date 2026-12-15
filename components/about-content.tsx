import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { ToolsIUse } from "@/components/design-engineer/ToolsIUse";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { StatsBand } from "@/components/stats-band";

const FACTS = [
  { label: "Currently", value: "Fullstack Developer at Raxza Global Technology" },
  { label: "Based in", value: "Cirebon, Indonesia" },
  {
    label: "Education",
    value: "Informatics Engineering, Universitas Muhammadiyah Cirebon (2023–2027)",
  },
  {
    label: "Recognition",
    value: "3rd Place ASTA 2026 (EKRAF) · 2nd Place Ficpactcup Web Dev · BNSP Certified",
  },
  { label: "Focus", value: "Next.js · NestJS · PostgreSQL · TypeScript" },
];

const PRINCIPLES = [
  {
    title: "End-to-end integrity",
    description:
      "From PostgreSQL indexing to zero-drift TypeScript contracts and fluid client interactions — every layer built with strict boundary validation and resilience.",
  },
  {
    title: "Minimalist, native first",
    description:
      "Standard library and platform features first. No unrequested abstractions; the shortest robust diff that works reliably wins.",
  },
  {
    title: "AI as a tool, not a crutch",
    description:
      "Multi-agent workflows accelerate delivery, but architecture, verification, and final quality stay under human engineering judgment.",
  },
  {
    title: "Production discipline",
    description:
      "No dead buttons, no broken states. Accessible interfaces, honest error handling, and tested workflows before anything ships.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-text)]">
      {children}
    </p>
  );
}

export function AboutContent() {
  return (
    <div className="space-y-14 sm:space-y-20">
      {/* Header */}
      <header className="space-y-4">
        <SectionLabel>About</SectionLabel>
        <h1 className="font-serif text-[28px] sm:text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--color-fg)]">
          Engineering resilient systems and modern web experiences.
        </h1>
      </header>

      {/* Portrait + biography */}
      <section className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:gap-10">
        <figure className="sm:col-span-5">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
            <Image
              src={DATA.avatarUrl}
              alt={DATA.name}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 300px"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-3">
            <span className="text-[13px] font-medium text-[var(--color-fg)]">
              {DATA.name}
            </span>
            <span className="font-mono text-[11px] text-[var(--color-fg-secondary)]">
              {DATA.location}
            </span>
          </figcaption>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Link
              href="/contact"
              className="inline-flex min-h-[40px] items-center rounded-full bg-[var(--color-fg)] px-4 py-2 text-[12.5px] font-medium text-[var(--color-fg-inverse)] transition-opacity hover:opacity-90"
            >
              Get in touch
            </Link>
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[var(--color-border)] px-4 py-2 text-[12.5px] font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-border-strong)]"
            >
              GitHub
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[var(--color-border)] px-4 py-2 text-[12.5px] font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-border-strong)]"
            >
              LinkedIn
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </figure>

        <div className="space-y-4 text-[15px] leading-[1.7] text-[var(--color-fg-secondary)] sm:col-span-7">
          <p>
            I am{" "}
            <span className="font-medium text-[var(--color-fg)]">{DATA.name}</span>, a
            Software Engineer &amp; Fullstack Developer based in Cirebon, Indonesia. I
            build end-to-end web applications with Next.js, NestJS, and PostgreSQL —
            with strict type safety, resilient database design, and tested,
            production-ready code.
          </p>
          <p>
            Currently a Fullstack Developer at{" "}
            <Link
              href="/experience/raxza-global-technology"
              className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-border-strong)] underline-offset-[3px] transition-colors hover:decoration-[var(--color-fg)]"
            >
              Raxza Global Technology
            </Link>
            , working on a large-scale enterprise operations and analytics platform.
            Previously I built the library system at Library UMC and interfaces for
            UIN Siber Cirebon and Digital Hero.
          </p>
          <p>
            Outside of work, I compete and build in public: RERASA took 3rd place at
            ASTA 2026 (EKRAF), SmartSeum took 2nd place at the Ficpactcup Web
            Development Competition, and I hold a BNSP Junior Web Developer
            certification.
          </p>

        </div>
      </section>

      {/* Facts, full width so the portrait and biography columns stay balanced */}
      <dl className="grid grid-cols-1 gap-x-10 border-y border-[var(--color-border)] sm:grid-cols-2">
        {FACTS.map((fact) => (
          <div
            key={fact.label}
            className="grid grid-cols-[110px_1fr] gap-3 border-b border-[var(--color-border)] py-3 text-[13px] last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
          >
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-secondary)] pt-0.5">
              {fact.label}
            </dt>
            <dd className="text-[var(--color-fg)]">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {/* Stats */}
      <section aria-label="Highlights in numbers" className="border-y border-[var(--color-border)]">
        <StatsBand
          stats={[
            { value: 2, suffix: "x", label: "Award winner (ASTA & Ficpactcup)" },
            { value: 5, label: "Featured projects shipped" },
            { value: 4, label: "Engineering roles so far" },
            { value: 1, label: "BNSP certification" },
          ]}
        />
      </section>

      {/* Principles */}
      <section className="space-y-6">
        <div className="space-y-2">
          <SectionLabel>Methodology</SectionLabel>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--color-fg)]">
            How I build
          </h2>
        </div>

        <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {PRINCIPLES.map((principle, idx) => (
            <li
              key={principle.title}
              className="grid grid-cols-[40px_1fr] gap-3 py-5 sm:grid-cols-[56px_1fr] sm:gap-4"
            >
              <span className="font-mono text-[12px] text-[var(--color-fg-secondary)] pt-1">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="space-y-1.5">
                <h3 className="text-[15px] font-medium text-[var(--color-fg)]">
                  {principle.title}
                </h3>
                <p className="max-w-xl text-[14px] leading-relaxed text-[var(--color-fg-secondary)]">
                  {principle.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Experience + tools */}
      <ExperienceTimeline />
      <ToolsIUse />

      {/* CTA */}
      <section className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <SectionLabel>Next step</SectionLabel>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--color-fg)]">
            Let’s build something exceptional.
          </h2>
          <p className="max-w-md text-[14px] leading-relaxed text-[var(--color-fg-secondary)]">
            Have an engineering opening, a technical project, or an architecture
            challenge? I’m open to high-impact work.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-fg)] px-5 py-2.5 text-[13px] font-medium text-[var(--color-fg-inverse)] transition-opacity hover:opacity-90"
          >
            <span>Get in touch</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-border)] px-5 py-2.5 text-[13px] font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-border-strong)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
