"use client";

import * as React from "react";
import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";
import { CERTIFICATES_DATA, type CertificateItem } from "@/lib/data/certificates";
import { ChangelogTimeline, type ChangelogEntry } from "@/components/changelog-timeline";

function buildCredentialEntry(item: CertificateItem): ChangelogEntry {
  const isAward = item.category === "Award";

  return {
    id: item.slug,
    date: item.year,
    dateLabel: item.year,
    dateMeta: item.credentialId,
    title: item.title,
    href: `/awards/${item.slug}`,
    actionLabel: "Detail",
    badges: (
      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-fg)]/85">
        {isAward ? (
          <Award
            className="size-3.5 shrink-0 text-[var(--color-accent-text)]"
            aria-hidden="true"
          />
        ) : (
          <ShieldCheck
            className="size-3.5 shrink-0 text-[var(--color-fg-secondary)]"
            aria-hidden="true"
          />
        )}
        <span>{item.issuer}</span>
      </span>
    ),
    hoverContent: (
      <div className="flex flex-col gap-2.5">
        {item.certificateImage && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
            <Image
              src={item.certificateImage}
              alt={`${item.title} credential`}
              fill
              sizes="290px"
              className="object-cover"
            />
          </div>
        )}

        <div>
          <p className="text-[13px] font-medium text-[var(--color-fg)] leading-snug">
            {item.title}
          </p>
          <p className="mt-0.5 flex items-center justify-between gap-2 text-[11.5px] font-mono text-[var(--color-fg-secondary)]">
            <span className="truncate">{item.issuer}</span>
            <span className="shrink-0">{item.year}</span>
          </p>
        </div>

        {item.highlights && item.highlights.length > 0 && (
          <ul className="space-y-1 text-[12px] leading-relaxed text-[var(--color-fg-secondary)] list-disc pl-4">
            {item.highlights.slice(0, 2).map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}

        {item.skills && item.skills.length > 0 && (
          <p className="pt-1.5 border-t border-[var(--color-border)] text-[11px] font-mono text-[var(--color-fg-secondary)] truncate">
            {item.skills.slice(0, 4).join(" / ")}
          </p>
        )}
      </div>
    ),
    body: <p>{item.summary}</p>,
  };
}

export function AwardsSection() {
  const awards = CERTIFICATES_DATA.filter((item) => item.category === "Award").map(
    buildCredentialEntry
  );

  return (
    <section
      id="awards"
      aria-labelledby="awards-title"
      className="scroll-mt-16 py-10 border-t border-[var(--color-border)]"
    >
      <div className="mb-6">
        <h2
          id="awards-title"
          className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
        >
          Awards & Recognitions
        </h2>
        <p className="text-[14px] text-[var(--color-fg-secondary)] mt-0.5">
          Competition wins and academic recognitions. Click any entry for details and photos.
        </p>
      </div>

      <ChangelogTimeline
        entries={awards}
        initialCount={10}
        showControls={false}
        countLabel={{ singular: "award", plural: "awards" }}
      />
    </section>
  );
}

export function CertificatesSection() {
  const certificates = CERTIFICATES_DATA.filter(
    (item) => item.category === "Certificate"
  ).map(buildCredentialEntry);

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="scroll-mt-16 py-10 border-t border-[var(--color-border)]"
    >
      <div className="mb-6">
        <h2
          id="certificates-title"
          className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
        >
          Certificates
        </h2>
        <p className="text-[14px] text-[var(--color-fg-secondary)] mt-0.5">
          Verified technical credentials and specializations. Click any entry for certificate details.
        </p>
      </div>

      <ChangelogTimeline
        entries={certificates}
        initialCount={10}
        showControls={false}
        countLabel={{ singular: "certificate", plural: "certificates" }}
      />
    </section>
  );
}
