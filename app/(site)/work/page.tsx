import React from "react";
import { Metadata } from "next";
import ProjectSection from "@/components/section/projects-section";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore production web applications, distributed backend services, and autonomous AI-driven systems engineered by Rizqi Noor Fauzan.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />

      {/* Projects Section with category filter & case studies */}
      <ProjectSection />

      {/* Bottom CTA Banner */}
      <div className="mt-14 p-7 sm:p-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-center space-y-4">
        <h2 className="font-serif text-xl sm:text-2xl font-medium tracking-[-0.015em] text-[var(--color-fg)]">
          Interested in Collaborating on a System?
        </h2>
        <p className="text-[var(--color-fg-secondary)] text-sm sm:text-base max-w-xl mx-auto">
          Whether you need high-throughput backend architecture, resilient full-stack applications, or autonomous AI agent pipelines.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-fg)] text-[var(--color-fg-inverse)] font-medium text-xs sm:text-sm transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
