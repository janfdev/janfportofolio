import React from "react";
import type { Metadata } from "next";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on fullstack engineering, shipping products, and building in public.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />
      <header className="space-y-4">
        <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-text)]">
          Blog
        </p>
        <h1 className="font-serif text-[28px] sm:text-4xl font-medium leading-[1.15] tracking-[-0.015em] text-[var(--color-fg)]">
          Writing, coming soon.
        </h1>
        <p className="max-w-xl text-[15px] leading-[1.7] text-[var(--color-fg-secondary)]">
          Notes on fullstack engineering, shipping products, and building in
          public are on the way. Until then, the work itself is on the{" "}
          <a
            href="/work"
            className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-border-strong)] underline-offset-[3px] transition-colors hover:decoration-[var(--color-fg)]"
          >
            work page
          </a>
          .
        </p>
      </header>
      <Footer />
    </main>
  );
}
