"use client";

import React, { useState } from "react";
import ProjectCard from "../project";
import { DATA, ProjectCategory } from "../../lib/data/resume";
import { BlurFade } from "../ui/blur-fade";
import { BLUR_FADE_DELAY } from "../../lib/type";
import { AnimatePresence, motion } from "motion/react";

const CATEGORIES: ProjectCategory[] = ["All", "Fullstack", "Backend & API"];

const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? DATA.projects
      : DATA.projects.filter((p) => p.category === activeCategory);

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

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-3">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === "All"
                  ? DATA.projects.length
                  : DATA.projects.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-foreground text-background shadow-xs scale-102"
                      : "bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/50"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-background/20 text-background"
                        : "bg-muted-foreground/15 text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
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
