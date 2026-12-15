"use client";

import * as React from "react";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { DATA } from "@/lib/data/resume";
import { getProjectTechStack } from "@/lib/data/tech-icons";
import { HoverCard } from "@/components/hover-card";

export function SelectedWork() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollerRef.current;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const scroller = scrollerRef.current;
    if (scroller) {
      scroller.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
      return () => {
        scroller.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollerRef.current) return;
    const distance = 300;
    scrollerRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="py-10 border-t border-[var(--color-border)]"
    >
      <div className="flex items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2
            id="work-title"
            className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
          >
            Selected work
          </h2>
          <p className="text-[14px] text-[var(--color-fg-secondary)] mt-0.5">
            Production systems, fullstack platforms & distributed APIs
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/work"
            className="hidden sm:inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors mr-1"
          >
            <span>All work</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Previous work items"
            className="flex size-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-muted)] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Next work items"
            className="flex size-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-muted)] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative -mx-5 sm:-mx-6 px-5 sm:px-6">
        <ul
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {DATA.projects.map((project) => {
            const href = `/projects/${project.slug}`;
            const leadMetric = project.metrics?.[0];
            const techStack = getProjectTechStack(
              project.tags,
              project.tagsIcon
            ).slice(0, 5);

            return (
              <li key={project.slug} className="shrink-0 snap-start">
                <HoverCard
                  side="top"
                  align="start"
                  openDelay={200}
                  closeDelay={180}
                  width={320}
                  className="shadow-lg"
                  content={
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-[var(--color-fg)] leading-snug">
                            {project.title}
                          </p>
                          <p className="mt-0.5 text-[11px] font-mono text-[var(--color-fg-secondary)]">
                            {project.role} · {project.year}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-fg-secondary)]">
                          {project.category}
                        </span>
                      </div>

                      <p className="text-[12px] leading-relaxed text-[var(--color-fg-secondary)] line-clamp-2">
                        {project.overview}
                      </p>

                      {techStack.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-[var(--color-border)]">
                          {techStack.map((tech) => (
                            <span
                              key={tech.key}
                              className="inline-flex items-center gap-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--color-fg)]"
                            >
                              {tech.src && (
                                <Image
                                  src={tech.src}
                                  alt=""
                                  width={12}
                                  height={12}
                                  unoptimized
                                  aria-hidden="true"
                                  className={`size-3 object-contain${tech.invertInLight ? " invert dark:invert-0" : ""}${tech.invertInDark ? " dark:invert" : ""}${tech.rounded ? " rounded-[2px]" : ""}`}
                                />
                              )}
                              <span>{tech.label}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  }
                >
                  <Link
                    href={href}
                    className="group relative flex flex-col gap-2.5 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] rounded-[18px]"
                  >
                    <div className="relative w-[250px] sm:w-[280px] aspect-[16/10] overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 250px, 280px"
                        className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                        <span className="text-[11px] font-mono font-medium text-white bg-black/65 backdrop-blur-xs px-2.5 py-0.5 rounded-md">
                          Case Study ↗
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 px-0.5 w-[250px] sm:w-[280px]">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-[14px] font-medium text-[var(--color-fg)] group-hover:underline underline-offset-4 transition-colors">
                          {project.title}
                        </h3>
                        <span className="text-[11px] font-mono text-[var(--color-fg-secondary)] shrink-0">
                          {project.year || "2024"}
                        </span>
                      </div>

                      <p className="line-clamp-1 text-[12px] text-[var(--color-fg-secondary)]">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                        {leadMetric && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-medium bg-[var(--color-bg-subtle)] text-[var(--color-fg)] border border-[var(--color-border)]">
                            {leadMetric.value} · {leadMetric.label}
                          </span>
                        )}
                        <span className="truncate text-[11px] font-mono text-[var(--color-fg-secondary)]">
                          {project.role}
                        </span>
                      </div>
                    </div>
                  </Link>
                </HoverCard>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-3 sm:hidden">
        <Link
          href="/work"
          className="inline-flex items-center gap-1 min-h-[44px] text-[13px] font-medium text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors"
        >
          <span>All work</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
