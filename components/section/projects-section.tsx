"use client";

import React, { useState } from "react";
import ProjectCard from "../project";
import { DATA, ProjectCategory } from "../../lib/data/resume";
import { BlurFade } from "../ui/blur-fade";
import { BLUR_FADE_DELAY } from "../../lib/type";
import { AnimatePresence, motion } from "motion/react";
import { SegmentedControl } from "@/components/segmented-control";

const CATEGORIES: ProjectCategory[] = ["All", "Fullstack", "Backend & API"];

const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? DATA.projects
      : DATA.projects.filter((p) => p.category === activeCategory);

  const segmentOptions = CATEGORIES.map((cat) => {
    const count =
      cat === "All"
        ? DATA.projects.length
        : DATA.projects.filter((p) => p.category === cat).length;

    return {
      value: cat,
      label: (
        <span className="inline-flex items-center gap-1.5">
          <span>{cat}</span>
          <span className="rounded px-1 py-px font-mono text-[10px] opacity-70 tabular-nums">
            {count}
          </span>
        </span>
      ),
    };
  });

  return (
    <section id="projects" className="scroll-mt-28 mt-2 mb-12 w-full">
      <BlurFade delay={BLUR_FADE_DELAY * 11}>
        <div className="flex flex-col items-start space-y-2 mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.015em] text-foreground leading-[1.15]">
            Selected Works & Case Studies
          </h1>
          <p className="max-w-xl text-sm sm:text-base text-muted-foreground">
            Production web platforms, distributed APIs, and fullstack applications built with modern engineering standards.
          </p>

          {/* Hairline SegmentedControl Category Filter */}
          <div className="pt-3 max-w-full overflow-x-auto">
            <SegmentedControl
              label="Filter projects by category"
              size="lg"
              radius="rounded"
              value={activeCategory}
              onValueChange={(v) => setActiveCategory(v as ProjectCategory)}
              options={segmentOptions}
              className="border-[var(--color-border)] bg-[var(--color-bg-subtle)]"
            />
          </div>
        </div>
      </BlurFade>

      {/* 2-Column Responsive Grid aligned with max-w-[720px] editorial subpages */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug || project.title}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default ProjectSection;
