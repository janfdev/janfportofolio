"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import { HoverCard } from "./hover-card";
import { NumberRoll } from "./number-roll";
import { TextMorph } from "./text-morph";

export interface ChangelogEntry {
  id: string;
  date: string | Date;
  /** Optional raw display label when `date` is a range (e.g. "Jan 2025 - Present"). */
  dateLabel?: string;
  /** Optional compact secondary line under the date (e.g. location or credential ID). */
  dateMeta?: string;
  title: string;
  /** Optional route or external URL for the entry title. Defaults to `#${id}`. */
  href?: string;
  /** Opens `href` in a new tab when true. */
  external?: boolean;
  version?: string;
  /** e.g. ["new"], ["improved", "fixed"]. */
  tags?: string[];
  /** Custom hairline badges or metadata row rendered above the title. */
  badges?: React.ReactNode;
  /** Optional leading icon/logo rendered beside the badge row. */
  leading?: React.ReactNode;
  /** Optional desktop hover/focus preview card content (rendered via HoverCard). */
  hoverContent?: React.ReactNode;
  /** Label shown on the right of internal/external link titles (defaults to "Detail"). */
  actionLabel?: string;
  body?: React.ReactNode;
  /** An image or video under the text. */
  media?: React.ReactNode;
}

export const TIMELINE_EASE = "cubic-bezier(0.16,1,0.3,1)";
export const TIMELINE_THROW = "cubic-bezier(0.34,1.36,0.64,1)";
export const TIMELINE_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

export const TAG_LABEL: Record<string, string> = {
  new: "New",
  improved: "Improved",
  fixed: "Fixed",
};

export const TAG_TONE: Record<string, string> = {
  new: "bg-primary/10 text-primary",
  improved: "bg-muted text-foreground/80",
  fixed: "bg-muted text-muted-foreground",
};

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export const useTimelineReducedMotion = () =>
  React.useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => false
  );

/** Formats an ISO/Date string safely, preserving plain ranges like "Jan 2025 - Present". */
export function formatEntryDate(
  d: string | Date,
  dateLabel?: string,
  locales?: string | string[]
): { display: string; iso?: string } {
  if (dateLabel) {
    return { display: dateLabel };
  }
  if (typeof d === "string" && /^\d{4}(\s*-\s*(\d{4}|Present))?$/i.test(d.trim())) {
    return { display: d };
  }
  const parsed = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(parsed.getTime())) {
    return { display: String(d) };
  }
  return {
    display: parsed.toLocaleDateString(locales ?? "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    iso: parsed.toISOString(),
  };
}

/** Rises out of a light blur the first time it scrolls into view. */
export function TimelineArrive({
  reduced,
  children,
}: {
  reduced: boolean;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [seen, setSeen] = React.useState(reduced);

  React.useEffect(() => {
    if (seen) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -4% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen]);

  return (
    <div
      ref={ref}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? "none" : "translateY(12px)",
        filter: seen ? "none" : "blur(3px)",
        transition: reduced
          ? "none"
          : `opacity 500ms ${TIMELINE_EASE}, transform 640ms ${TIMELINE_EASE}, filter 500ms ${TIMELINE_EASE}`,
      }}
    >
      {children}
    </div>
  );
}

export function TimelineFilterBar({
  chips,
  filter,
  setFilter,
  pill,
  chipRefs,
  reduced,
  matchesCount,
  countLabel,
}: {
  chips: { tag: string | null; label: string }[];
  filter: string | null;
  setFilter: (tag: string | null) => void;
  pill: { left: number; width: number; ready: boolean };
  chipRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  reduced: boolean;
  matchesCount: number;
  countLabel: { singular: string; plural: string };
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div
        role="radiogroup"
        aria-label="Filter entries"
        className="relative inline-flex rounded-full bg-[var(--color-bg-muted)] p-0.5"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0.5 left-0 rounded-full bg-[var(--color-bg)] shadow-[0_0_0_1px_var(--color-border)]"
          style={{
            width: pill.width,
            transform: `translateX(${pill.left}px)`,
            transition:
              pill.ready && !reduced
                ? `transform 460ms ${TIMELINE_THROW}, width 380ms ${TIMELINE_EASE}`
                : "none",
          }}
        />
        {chips.map((c, i) => {
          const selected = c.tag === filter;
          return (
            <button
              key={c.label}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setFilter(c.tag)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const next =
                  (i + (e.key === "ArrowRight" ? 1 : -1) + chips.length) % chips.length;
                setFilter(chips[next].tag);
                chipRefs.current[next]?.focus();
              }}
              className={`cursor-pointer relative h-8 rounded-full px-3.5 text-[12.5px] font-medium transition-colors duration-300 ${TIMELINE_FOCUS} ${
                selected
                  ? "text-[var(--color-fg)]"
                  : "text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>
      <p className="flex items-baseline gap-[0.3em] text-[12.5px] font-mono tabular-nums text-[var(--color-fg-secondary)]">
        <NumberRoll value={matchesCount} duration={600} />
        <TextMorph>
          {matchesCount === 1 ? countLabel.singular : countLabel.plural}
        </TextMorph>
      </p>
    </div>
  );
}

export function TimelineEntryArticle({
  entry,
  lit,
  reduced,
  locales,
  dotRef,
  isLast,
}: {
  entry: ChangelogEntry;
  lit: boolean;
  reduced: boolean;
  locales?: string | string[];
  dotRef: (el: HTMLSpanElement | null) => void;
  isLast?: boolean;
}) {
  const { display, iso } = formatEntryDate(entry.date, entry.dateLabel, locales);
  const href = entry.href ?? `#${entry.id}`;
  const isInternal = Boolean(entry.href && entry.href.startsWith("/") && !entry.external);

  const linkClass = `group/link inline-flex w-full items-center justify-between gap-3 rounded-lg min-h-[44px] sm:min-h-0 py-1 sm:py-0 text-left transition-colors ${TIMELINE_FOCUS}`;

  const titleInner = (
    <>
      <span className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-[var(--color-fg)] group-hover/link:text-[var(--color-focus)] transition-colors">
        {entry.title}
      </span>
      {entry.href && (
        <span className="inline-flex items-center gap-1 text-[12px] font-mono text-[var(--color-fg-secondary)] group-hover/link:text-[var(--color-fg)] shrink-0 transition-colors">
          {entry.external ? (
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <>
              <span className="hidden sm:inline">{entry.actionLabel ?? "Detail"}</span>
              <ChevronRight
                className="size-4 transition-transform group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </span>
      )}
    </>
  );

  const linkElement = isInternal ? (
    <Link href={href} className={linkClass}>
      {titleInner}
    </Link>
  ) : entry.external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {titleInner}
    </a>
  ) : (
    <a href={href} className={linkClass}>
      {titleInner}
    </a>
  );

  return (
    <article
      className={`grid grid-cols-[11px_1fr] gap-x-4 pl-4 @[36rem]:grid-cols-[116px_11px_1fr] @[36rem]:gap-x-5 @[36rem]:pl-0 ${
        isLast ? "pb-2" : "pb-8"
      }`}
    >
      {/* Desktop Left Date Rail */}
      <div className="hidden pt-0.5 text-right @[36rem]:block">
        <time
          dateTime={iso}
          className="font-mono text-[12px] text-[var(--color-fg-secondary)] leading-snug block"
        >
          {display}
        </time>
        {(entry.dateMeta || entry.version) && (
          <p className="mt-0.5 font-mono text-[11px] text-[var(--color-fg-secondary)]/85 truncate">
            {entry.dateMeta ?? entry.version}
          </p>
        )}
      </div>

      {/* Dot Marker */}
      <span
        ref={dotRef}
        aria-hidden="true"
        className="relative mt-[6px] flex size-[11px] items-center justify-center rounded-full bg-[var(--color-bg)] shadow-[inset_0_0_0_1px_var(--color-border-strong)] transition-[box-shadow] duration-500"
        style={{
          boxShadow: lit
            ? "inset 0 0 0 1px var(--color-accent)"
            : undefined,
        }}
      >
        <span
          className="size-[5px] rounded-full bg-[var(--color-accent)]"
          style={{
            transform: lit ? "scale(1)" : "scale(0)",
            transition: reduced ? "none" : `transform 420ms ${TIMELINE_THROW}`,
          }}
        />
      </span>

      {/* Right Content Column */}
      <div className="min-w-0">
        {/* Mobile Date Line */}
        <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 @[36rem]:hidden">
          <time
            dateTime={iso}
            className="font-mono text-[11.5px] text-[var(--color-fg-secondary)]"
          >
            {display}
          </time>
          {(entry.dateMeta || entry.version) && (
            <>
              <span aria-hidden="true" className="text-[var(--color-fg-secondary)]">
                ·
              </span>
              <span className="font-mono text-[11px] text-[var(--color-fg-secondary)]">
                {entry.dateMeta ?? entry.version}
              </span>
            </>
          )}
        </div>

        {/* Leading Logo + Badges Row */}
        {(entry.leading || entry.badges || (entry.tags && entry.tags.length > 0)) && (
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            {entry.leading}
            {entry.badges}
            {entry.tags &&
              entry.tags.map((t) => (
                <span
                  key={t}
                  className={`rounded-full px-2 py-px text-[11px] font-medium ${
                    TAG_TONE[t] ?? "bg-muted text-foreground/80"
                  }`}
                >
                  {TAG_LABEL[t] ?? t}
                </span>
              ))}
          </div>
        )}

        {/* Heading + Optional Desktop HoverCard */}
        <h3>
          {entry.hoverContent ? (
            <HoverCard content={entry.hoverContent} side="bottom" align="start" width={320}>
              {linkElement}
            </HoverCard>
          ) : (
            linkElement
          )}
        </h3>

        {entry.body && (
          <div className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--color-fg-secondary)] [&_li]:mt-1 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
            {entry.body}
          </div>
        )}
        {entry.media && (
          <div className="mt-3.5 overflow-hidden rounded-[14px] border border-[var(--color-border)]">
            {entry.media}
          </div>
        )}
      </div>
    </article>
  );
}
