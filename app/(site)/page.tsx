import React from "react";
import { HeaderHero } from "@/components/design-engineer/HeaderHero";
import { SelectedWork } from "@/components/design-engineer/SelectedWork";
import {
  AwardsSection,
  CertificatesSection,
} from "@/components/design-engineer/CertificatesAndAwards";
import {
  ExperienceSection,
  EducationSection,
} from "@/components/design-engineer/ExperienceSection";
import { ShippingInPublic } from "@/components/design-engineer/ShippingInPublic";
import { ToolsIUse } from "@/components/design-engineer/ToolsIUse";
import { Footer } from "@/components/design-engineer/Footer";
import { PopIt } from "@/components/design-engineer/PopIt";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)]">
      {/* Main Single-Column Editorial Container max-w-[640px] */}
      <main className="mx-auto max-w-[640px] px-5 sm:px-6">
        <HeaderHero />
        <SelectedWork />
        <AwardsSection />
        <CertificatesSection />
        <ExperienceSection />
        <EducationSection />
        <ShippingInPublic />
        <ToolsIUse />
        <PopIt />
        <Footer />
      </main>
    </div>
  );
}
