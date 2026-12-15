import React from "react";
import { Metadata } from "next";
import { AboutContent } from "@/components/about-content";
import { SiteSubpageNav } from "@/components/design-engineer/SiteSubpageNav";
import { Footer } from "@/components/design-engineer/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Rizqi Noor Fauzan, Software Engineer & Fullstack Developer at Raxza Global Technology, based in Cirebon, Indonesia.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-14 sm:pt-16 pb-10 px-5 sm:px-6 max-w-[720px] mx-auto">
      <SiteSubpageNav />
      <AboutContent />
      <Footer />
    </main>
  );
}
