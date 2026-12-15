"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { ContactDock } from "./ContactDock";
import { ModeToggle } from "@/components/mode-toggle";
import { Badge } from "@/components/badge";
import { Dialog } from "@/components/hairline/dialog";

export function HeaderHero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(DATA.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="pt-6 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
      {/* Mobile utility bar: Available status + 44px theme & contact triggers */}
      <div className="flex items-center justify-between gap-3 mb-5 sm:hidden">
        <Badge tone="success" outline dot size="sm">
          Available
        </Badge>
        <div className="flex items-center gap-1.5">
          <ModeToggle />
          <ContactDock placement="header" align="end" />
        </div>
      </div>

      {/* Identity row: full width on mobile so name & location never squeeze */}
      <div className="flex items-center gap-3.5 sm:gap-4 mb-6 min-w-0">
        <Dialog
          title={DATA.name}
          description={`${DATA.description} · ${DATA.location}`}
          size="sm"
          trigger={
            <button
              type="button"
              aria-label={`Lihat foto profil ${DATA.name}`}
              className="relative size-12 shrink-0 rounded-[14px] overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-subtle)] shadow-xs cursor-pointer transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              <Image
                src={DATA.avatarUrl}
                alt=""
                fill
                className="object-cover"
                priority
              />
            </button>
          }
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
            <Image
              src={DATA.avatarUrl}
              alt={`Foto profil ${DATA.name}`}
              fill
              sizes="(max-width: 640px) 92vw, 400px"
              className="object-cover"
            />
          </div>
        </Dialog>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="font-serif text-[21px] sm:text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-[var(--color-fg)]">
              {DATA.name}
            </h1>
            <Badge tone="success" outline dot size="sm" className="hidden sm:inline-flex">
              Available
            </Badge>
          </div>
          <p className="text-[13.5px] sm:text-[14px] text-[var(--color-fg-secondary)] leading-snug mt-0.5 text-pretty">
            {DATA.description} · {DATA.location}
          </p>
        </div>
      </div>

      {/* Editorial Bio Copy */}
      <div className="flex flex-col gap-4 text-[16px] leading-[1.65] text-[var(--color-fg)]">
        <p>
          I am a Software Engineer & Fullstack Developer based in Cirebon, Indonesia. I build end-to-end web applications with Next.js, NestJS, and PostgreSQL — with strict type safety, resilient database design, and tested, production-ready code.
        </p>

        <p>
          Currently a Fullstack Developer at{" "}
          <Link
            href="/experience/raxza-global-technology"
            className="group relative inline-flex items-center gap-0.5 font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            Raxza Global Technology
          </Link>{" "}
          and previously built the library system at Library UMC and interfaces for{" "}
          <a
            href="https://uinssc.ac.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-0.5 font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            UIN Siber Cirebon
          </a>{" "}
          and{" "}
          <a
            href="https://digitalhero.id"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-0.5 font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            Digital Hero
          </a>
          . Creator of{" "}
          <Link
            href="/projects/smartseum"
            className="group relative inline-flex items-center gap-0.5 font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            Smartseum
          </Link>{" "}
          and{" "}
          <Link
            href="/projects/quavity"
            className="group relative inline-flex items-center gap-0.5 font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            Quavity
          </Link>
          .
        </p>

        <p>
          Connect with me on{" "}
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            GitHub
          </a>
          ,{" "}
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors"
          >
            LinkedIn
          </a>
          , or reach me directly via{" "}
          <button
            type="button"
            onClick={copyEmail}
            className="group relative inline-flex items-center gap-1 font-medium underline decoration-[var(--color-border-strong)] underline-offset-[3px] hover:decoration-[var(--color-fg)] transition-colors cursor-pointer"
            title="Click or press C to copy email address"
          >
            <span>email</span>
            <span className="inline-block transition-transform duration-150">
              {copied ? (
                <Check className="size-3.5 text-[var(--color-success-text)]" />
              ) : (
                <Copy className="size-3.5 text-[var(--color-fg-secondary)] group-hover:text-[var(--color-fg)]" />
              )}
            </span>
          </button>
          .
        </p>
      </div>
    </header>
  );
}
