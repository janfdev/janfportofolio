"use client";

import * as React from "react";
import { TextMorph } from "./text-morph";
import {
  type ChangelogEntry,
  TAG_LABEL,
  TIMELINE_EASE,
  TIMELINE_FOCUS,
  TimelineArrive,
  TimelineEntryArticle,
  TimelineFilterBar,
  useTimelineReducedMotion,
} from "./changelog-shared";

export type { ChangelogEntry };

export interface ChangelogTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  entries: ChangelogEntry[];
  /** How many show before "Show older". */
  initialCount?: number;
  /** Filter chips, by tag; defaults to the tags in the entries. */
  filters?: { tag: string; label: string }[];
  locales?: string | string[];
  /** Hide filter/count controls when rendering a short fixed timeline. */
  showControls?: boolean;
  /** Label used beside the entry counter. */
  countLabel?: { singular: string; plural: string };
}

export function ChangelogTimeline({
  entries,
  initialCount = 4,
  filters: filtersProp,
  locales,
  showControls,
  countLabel = { singular: "update", plural: "updates" },
  className = "",
  ...props
}: ChangelogTimelineProps) {
  const reduced = useTimelineReducedMotion();
  const id = React.useId();
  const [filter, setFilter] = React.useState<string | null>(null);
  const [showAll, setShowAll] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [passed, setPassed] = React.useState<Set<string>>(() => new Set());
  const rootRef = React.useRef<HTMLDivElement>(null);
  const railRef = React.useRef<HTMLDivElement>(null);
  const dotRefs = React.useRef(new Map<string, HTMLSpanElement>());
  const chipRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = React.useState({ left: 0, width: 0, ready: false });

  const filters = React.useMemo(() => {
    if (filtersProp) return filtersProp;
    const tags = Array.from(new Set(entries.flatMap((e) => e.tags ?? [])));
    return tags.map((tag) => ({
      tag,
      label: TAG_LABEL[tag] ?? tag.charAt(0).toUpperCase() + tag.slice(1),
    }));
  }, [entries, filtersProp]);
  const chips = [{ tag: null as string | null, label: "All" }, ...filters];

  const matches = entries.filter((e) => !filter || e.tags?.includes(filter));
  const limit = showAll ? Infinity : initialCount;
  const visibleEntries = matches.slice(0, limit);
  const shownIds = new Set(visibleEntries.map((e) => e.id));
  const lastShownId = visibleEntries[visibleEntries.length - 1]?.id;
  const hiddenOlder = Math.max(0, matches.length - initialCount);
  const shouldShowControls =
    showControls ?? (filters.length > 0 || hiddenOlder > 0);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const rail = railRef.current?.getBoundingClientRect();
      if (!rail) return;
      const anchor = window.innerHeight * 0.62;
      const p = Math.min(
        1,
        Math.max(0, (anchor - rail.top) / Math.max(1, rail.height))
      );
      setProgress((x) => (Math.abs(x - p) < 0.002 ? x : p));
      const now = new Set<string>();
      dotRefs.current.forEach((dot, key) => {
        if (dot.getBoundingClientRect().top + 5 <= anchor) now.add(key);
      });
      setPassed((s) =>
        s.size === now.size && [...now].every((k) => s.has(k)) ? s : now
      );
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) update();
    });
    observer.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  React.useEffect(() => {
    const t = window.setTimeout(
      () => window.dispatchEvent(new Event("resize")),
      520
    );
    return () => window.clearTimeout(t);
  }, [filter, showAll]);

  React.useLayoutEffect(() => {
    const el = chipRefs.current[chips.findIndex((c) => c.tag === filter)];
    if (!el) return;
    setPill((p) =>
      p.left === el.offsetLeft && p.width === el.offsetWidth
        ? p
        : { left: el.offsetLeft, width: el.offsetWidth, ready: p.width > 0 }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, filters.length]);

  const fold = (open: boolean): React.CSSProperties => ({
    gridTemplateRows: open ? "1fr" : "0fr",
    opacity: open ? 1 : 0,
    transition: reduced
      ? "none"
      : `grid-template-rows 480ms ${TIMELINE_EASE}, opacity ${open ? "380ms" : "160ms"} ${TIMELINE_EASE}`,
  });

  return (
    <div className="w-full">
      <div
        aria-hidden="true"
        data-natural-width
        className="grid h-0"
        style={{ gridTemplateColumns: "minmax(0, 720px)" }}
      />
      <div className="@container w-full">
        <div ref={rootRef} className={`w-full ${className}`} {...props}>
          {shouldShowControls && (
            <TimelineFilterBar
              chips={chips}
              filter={filter}
              setFilter={setFilter}
              pill={pill}
              chipRefs={chipRefs}
              reduced={reduced}
              matchesCount={matches.length}
              countLabel={countLabel}
            />
          )}

          {entries.length === 0 ? (
            <p className="py-6 text-[13.5px] text-[var(--color-fg-secondary)]">
              No timeline entries recorded yet.
            </p>
          ) : (
            <div className="relative">
              {/* The rail, and the line that fills it as you read. Aligned with TimelineEntryArticle dot centers. */}
              <div
                ref={railRef}
                aria-hidden="true"
                className="absolute bottom-2 top-2 left-[21px] w-px bg-[var(--color-border)] @[36rem]:left-[141px]"
              >
                <div
                  className="absolute inset-0 origin-top bg-[var(--color-accent)]"
                  style={{ transform: `scaleY(${progress})` }}
                />
              </div>

              <ol className="relative">
                {entries.map((entry) => {
                  const shown = shownIds.has(entry.id);
                  const lit = passed.has(entry.id);
                  return (
                    <li
                      key={entry.id}
                      id={entry.id}
                      inert={!shown}
                      aria-hidden={!shown || undefined}
                      className="grid scroll-mt-24"
                      style={fold(shown)}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <TimelineArrive reduced={reduced}>
                          <TimelineEntryArticle
                            entry={entry}
                            lit={lit}
                            reduced={reduced}
                            locales={locales}
                            isLast={entry.id === lastShownId && hiddenOlder === 0}
                            dotRef={(el) => {
                              if (el) dotRefs.current.set(entry.id, el);
                              else dotRefs.current.delete(entry.id);
                            }}
                          />
                        </TimelineArrive>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {hiddenOlder > 0 && (
                <div className="mt-4 pl-[43px] @[36rem]:pl-[167px]">
                  <button
                    type="button"
                    aria-expanded={showAll}
                    onClick={() => setShowAll((s) => !s)}
                    className={`cursor-pointer inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium text-[var(--color-fg)] shadow-[inset_0_0_0_1px_var(--color-border-strong)] transition-colors hover:bg-[var(--color-bg-hover)] ${TIMELINE_FOCUS}`}
                  >
                    <TextMorph>
                      {showAll ? "Show fewer" : `Show ${hiddenOlder} older`}
                    </TextMorph>
                  </button>
                </div>
              )}
            </div>
          )}

          <p id={`${id}-status`} role="status" className="sr-only">
            {`${matches.length} ${
              matches.length === 1 ? countLabel.singular : countLabel.plural
            }`}
          </p>
        </div>
      </div>
    </div>
  );
}
