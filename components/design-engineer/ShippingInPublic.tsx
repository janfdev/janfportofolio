"use client";

import * as React from "react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { DATA } from "@/lib/data/resume";

interface ApiContribution {
  date: string;
  count: number;
  level: number;
}

interface Day {
  countLabel: string;
  dateLabel: string;
  level: number;
}

interface Week {
  days: Day[];
}

function formatDateLabel(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function groupIntoWeeks(items: ApiContribution[], maxWeeks = 39): Week[] {
  const recent = items.slice(-(maxWeeks * 7));
  const weeks: Week[] = [];
  for (let i = 0; i < recent.length; i += 7) {
    const chunk = recent.slice(i, i + 7);
    weeks.push({
      days: chunk.map((d) => ({
        countLabel:
          d.count === 0
            ? "No contributions"
            : d.count === 1
            ? "1 contribution"
            : `${d.count} contributions`,
        dateLabel: `on ${formatDateLabel(d.date)}`,
        level: d.level ?? 0,
      })),
    });
  }
  return weeks;
}

export function ShippingInPublic() {
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredDay, setHoveredDay] = useState<{
    countLabel: string;
    dateLabel: string;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function loadContributions() {
      try {
        const res = await fetch(
          "https://github-contributions-api.jogruber.de/v4/janfdev?y=last"
        );
        if (!res.ok) throw new Error("GitHub API unavailable");
        const json = await res.json();

        if (active && Array.isArray(json.contributions)) {
          const all: ApiContribution[] = json.contributions;
          const grouped = groupIntoWeeks(all, 39);
          const recentSum = all
            .slice(-(39 * 7))
            .reduce((acc, item) => acc + (item.count || 0), 0);

          setWeeks(grouped);
          setTotalContributions(recentSum);
        }
      } catch {
        if (active) {
          setWeeks([]);
          setTotalContributions(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadContributions();
    return () => {
      active = false;
    };
  }, []);

  const getLevelClass = (level: number) => {
    switch (level) {
      case 1:
        return "bg-[#d8b4fe]/75 dark:bg-[#581c87]/80";
      case 2:
        return "bg-[#c084fc] dark:bg-[#7e22ce]";
      case 3:
        return "bg-[#9333ea] dark:bg-[#a855f7]";
      case 4:
        return "bg-[#7e22ce] dark:bg-[#c084fc]";
      default:
        return "bg-[var(--color-fg)]/8";
    }
  };

  const showTooltipForTarget = (target: HTMLElement, day: Day) => {
    if (!containerRef.current) return;
    const rect = target.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const rawX = rect.left - containerRect.left + rect.width / 2;
    const clampedX = Math.max(90, Math.min(containerRect.width - 90, rawX));
    setHoveredDay({
      countLabel: day.countLabel,
      dateLabel: day.dateLabel,
      x: clampedX,
      y: rect.top - containerRect.top,
    });
  };

  return (
    <section
      aria-labelledby="github-title"
      className="py-10 border-t border-[var(--color-border)]"
    >
      <div className="flex items-center justify-between mb-2">
        <h2
          id="github-title"
          className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
        >
          Shipping in public
        </h2>
        <a
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] font-mono text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors"
        >
          @janfdev
        </a>
      </div>

      <p className="mb-4 text-[14px]">
        {loading ? (
          <span className="text-[var(--color-fg-secondary)]">
            Loading GitHub activity...
          </span>
        ) : totalContributions !== null ? (
          <>
            <span className="font-medium text-[var(--color-fg)] tabular-nums">
              {totalContributions.toLocaleString()}
            </span>
            <span className="text-[var(--color-fg-secondary)]">
              {" "}
              contributions in the last 9 months
            </span>
          </>
        ) : (
          <span className="text-[var(--color-fg-secondary)]">
            Live contribution activity on GitHub (@janfdev)
          </span>
        )}
      </p>

      {loading ? (
        <div
          className="h-[112px] w-full rounded-xl bg-[var(--color-bg-subtle)] border border-[var(--color-border)] animate-pulse"
          aria-hidden="true"
        />
      ) : weeks.length > 0 ? (
        <div className="overflow-x-auto pb-2 -mx-1 px-1">
          <div
            ref={containerRef}
            role="group"
            aria-label={`GitHub contribution graph for @janfdev: ${
              totalContributions ?? 0
            } contributions in the last 9 months`}
            className="relative inline-flex gap-[3px] select-none py-2 pt-9"
            onMouseLeave={() => setHoveredDay(null)}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.days.map((day, dIdx) => (
                  <button
                    key={dIdx}
                    type="button"
                    aria-label={`${day.countLabel} ${day.dateLabel}`}
                    onMouseEnter={(e) => showTooltipForTarget(e.currentTarget, day)}
                    onFocus={(e) => showTooltipForTarget(e.currentTarget, day)}
                    onBlur={() => setHoveredDay(null)}
                    className={cn(
                      "size-3 rounded-[3px] transition-colors cursor-pointer hover:ring-1 hover:ring-[var(--color-fg)]/40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-focus)]",
                      getLevelClass(day.level)
                    )}
                  />
                ))}
              </div>
            ))}

            {/* High-Contrast Gliding Tooltip */}
            {hoveredDay && (
              <div
                role="tooltip"
                className="pointer-events-none absolute z-20 flex h-7 items-center gap-1.5 rounded-lg bg-[var(--color-bg-inverse)] px-2.5 text-[12px] whitespace-nowrap text-[var(--color-fg-inverse)] shadow-lg transition-all duration-75"
                style={{
                  left: `${hoveredDay.x}px`,
                  top: `${Math.max(0, hoveredDay.y - 34)}px`,
                  transform: "translateX(-50%)",
                }}
              >
                <span className="font-medium tabular-nums">
                  {hoveredDay.countLabel}
                </span>
                <span className="text-[var(--color-fg-inverse)]/70">
                  {hoveredDay.dateLabel}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <a
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-[13px] font-medium text-[var(--color-fg)] underline underline-offset-4"
        >
          View full activity on github.com/janfdev
        </a>
      )}
    </section>
  );
}
