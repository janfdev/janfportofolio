"use client";

import * as React from "react";
import Image from "next/image";
import { DATA } from "@/lib/data/resume";
import { ChangelogTrace, type ChangelogEntry } from "@/components/changelog-trace";
import { ChangelogTimeline } from "@/components/changelog-timeline";
import { Badge } from "@/components/badge";
import { Building2, GraduationCap, MapPin } from "lucide-react";

export function ExperienceSection() {
  const entries: ChangelogEntry[] = DATA.work.map((item) => {
    const isCurrent = item.end.toLowerCase() === "present";

    return {
      id: item.slug,
      date: `${item.start} - ${item.end}`,
      dateLabel: `${item.start} - ${item.end}`,
      dateMeta: item.location,
      title: item.title,
      href: `/experience/${item.slug}`,
      actionLabel: "Detail",
      leading: (
        <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-fg)]/90">
          <span className="relative size-5 shrink-0 overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
            <Image
              src={item.logoUrl}
              alt={item.company}
              fill
              sizes="20px"
              className="object-cover"
            />
          </span>
          <span>{item.company}</span>
        </span>
      ),
      badges: isCurrent ? (
        <Badge tone="success" outline dot size="sm">
          current
        </Badge>
      ) : undefined,
      hoverContent: (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-[var(--color-fg)] leading-snug">
                {item.title}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] font-mono text-[var(--color-fg-secondary)]">
                <Building2 className="size-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.company}</span>
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-[var(--color-fg-secondary)]">
              {item.start} - {item.end}
            </span>
          </div>

          {item.highlights && item.highlights.length > 0 && (
            <ul className="space-y-1 text-[12px] leading-relaxed text-[var(--color-fg-secondary)] list-disc pl-4">
              {item.highlights.slice(0, 2).map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-1 pt-1.5 border-t border-[var(--color-border)]">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-fg-secondary)]">
              <MapPin className="size-3 shrink-0" aria-hidden="true" />
              <span>{item.location}</span>
            </span>
            <span className="text-[11px] font-mono text-[var(--color-fg-secondary)] truncate">
              {item.techStack.slice(0, 4).join(" / ")}
            </span>
          </div>
        </div>
      ),
      body: <p>{item.summary}</p>,
    };
  });

  return (
    <section
      id="experience"
      aria-labelledby="exp-title"
      className="scroll-mt-16 py-10 border-t border-[var(--color-border)]"
    >
      <div className="mb-6">
        <h2
          id="exp-title"
          className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
        >
          Experience & Trajectory
        </h2>
        <p className="text-[14px] text-[var(--color-fg-secondary)] mt-0.5">
          Engineering roles and institution projects. Click any role for contributions and activity photos.
        </p>
      </div>

      <ChangelogTrace
        entries={entries}
        initialCount={10}
        showControls={false}
        countLabel={{ singular: "role", plural: "roles" }}
      />
    </section>
  );
}

export function EducationSection() {
  const entries: ChangelogEntry[] = DATA.education.map((edu, index) => {
    const isCurrent = edu.end.toLowerCase() === "present";

    return {
      id: `education-${index}`,
      date: `${edu.start} - ${edu.end}`,
      dateLabel: `${edu.start} - ${edu.end}`,
      title: edu.degree,
      href: edu.href,
      external: true,
      leading: (
        <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-fg)]/90">
          <span className="relative size-5 shrink-0 overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
            <Image
              src={edu.logoUrl}
              alt={edu.school}
              fill
              sizes="20px"
              className="object-cover"
            />
          </span>
          <span>{edu.school}</span>
        </span>
      ),
      badges: isCurrent ? (
        <Badge tone="success" outline dot size="sm">
          current
        </Badge>
      ) : undefined,
      hoverContent: (
        <div className="flex flex-col gap-2">
          <div className="flex items-start gap-2.5">
            <div className="relative size-8 shrink-0 overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
              <Image
                src={edu.logoUrl}
                alt={edu.school}
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-[var(--color-fg)] leading-snug">
                {edu.degree}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-[var(--color-fg-secondary)]">
                <GraduationCap className="size-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{edu.school}</span>
              </p>
            </div>
          </div>
          <p className="pt-1.5 border-t border-[var(--color-border)] text-[11.5px] font-mono text-[var(--color-fg-secondary)]">
            {edu.start} - {edu.end} · Opens university website
          </p>
        </div>
      ),
      body: <p>Undergraduate program at {edu.school}.</p>,
    };
  });

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-16 py-10 border-t border-[var(--color-border)]"
    >
      <div className="mb-6">
        <h2
          id="education-title"
          className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
        >
          Education
        </h2>
        <p className="text-[14px] text-[var(--color-fg-secondary)] mt-0.5">
          Academic foundation in Informatics Engineering.
        </p>
      </div>

      <ChangelogTimeline
        entries={entries}
        initialCount={10}
        showControls={false}
        countLabel={{ singular: "degree", plural: "degrees" }}
      />
    </section>
  );
}
