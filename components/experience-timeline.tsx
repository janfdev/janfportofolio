import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { TechChips } from "@/components/design-engineer/TechChips";

export function ExperienceTimeline() {
  return (
    <section aria-labelledby="experience-title" className="space-y-6">
      <div className="space-y-2">
        <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-text)]">
          Career journey
        </p>
        <h2
          id="experience-title"
          className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--color-fg)]"
        >
          Work experience
        </h2>
      </div>

      <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        {DATA.work.map((item) => (
          <li key={item.slug} className="py-6 first:pt-6">
            <div className="flex items-start gap-4">
              <span className="relative mt-0.5 size-11 shrink-0 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
                <Image
                  src={item.logoUrl}
                  alt={`${item.company} logo`}
                  fill
                  sizes="44px"
                  className="object-cover"
                  unoptimized
                />
              </span>

              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[15px] font-medium text-[var(--color-fg)]">
                    {item.title}
                    <span className="text-[var(--color-fg-secondary)]"> · </span>
                    <Link
                      href={`/experience/${item.slug}`}
                      className="group inline-flex items-baseline gap-0.5 underline decoration-[var(--color-border-strong)] underline-offset-[3px] transition-colors hover:decoration-[var(--color-fg)]"
                    >
                      <span>{item.company}</span>
                      <ArrowUpRight
                        className="size-3.5 self-center text-[var(--color-fg-secondary)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-secondary)]">
                    {item.start} — {item.end}
                    {item.end === "Present" && (
                      <span
                        aria-hidden="true"
                        className="ml-2 inline-block size-1.5 rounded-full bg-emerald-500 align-middle"
                      />
                    )}
                  </p>
                </div>

                <p className="max-w-xl text-[14px] leading-relaxed text-[var(--color-fg-secondary)]">
                  {item.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
                  <TechChips items={item.techStack} />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-secondary)]">
                    {item.location}
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
