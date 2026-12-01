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

export interface ChangelogTraceProps extends React.HTMLAttributes<HTMLDivElement> {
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

type Point = { x: number; y: number };
type Route = { xs: number[]; ys: number[]; ls: number[]; total: number };

const STEP = 12; // how far the trace steps aside between entries
const CLEAR = 20; // straight run either side of a dot
const CORNER = 7; // how much of each bend is rounded
const LAG = 120; // how far the bead trails the page, in ms

/** The bends: straight through each stop, stepped aside between. */
function corners(x: number, stops: number[]): Point[] {
  const points: Point[] = [{ x, y: stops[0] }];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    const step = Math.min(STEP, Math.max(0, (b - a - 2 * CLEAR) / 3));
    if (step < 0.5) continue;
    points.push(
      { x, y: a + CLEAR },
      { x: x - step, y: a + CLEAR + step },
      { x: x - step, y: b - CLEAR - step },
      { x, y: b - CLEAR }
    );
  }
  points.push({ x, y: stops[stops.length - 1] });
  return points;
}

/** Rounds every bend into the path, and samples it so the bead can find any height along it without asking the DOM. */
function trace(points: Point[]): { d: string; route: Route } {
  const r = (n: number) => Math.round(n * 100) / 100;
  const xs = [points[0].x];
  const ys = [points[0].y];
  const ls = [0];
  const add = (x: number, y: number) => {
    const i = xs.length - 1;
    ls.push(ls[i] + Math.hypot(x - xs[i], y - ys[i]));
    xs.push(x);
    ys.push(y);
  };
  let d = `M${r(points[0].x)} ${r(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [prev, p, next] = [points[i - 1], points[i], points[i + 1]];
    const d1 = Math.hypot(p.x - prev.x, p.y - prev.y);
    const d2 = Math.hypot(next.x - p.x, next.y - p.y);
    const k = Math.min(CORNER, d1 / 2, d2 / 2);
    if (!(k > 0)) continue;
    const a = { x: p.x + ((prev.x - p.x) * k) / d1, y: p.y + ((prev.y - p.y) * k) / d1 };
    const b = { x: p.x + ((next.x - p.x) * k) / d2, y: p.y + ((next.y - p.y) * k) / d2 };
    d += `L${r(a.x)} ${r(a.y)}Q${r(p.x)} ${r(p.y)} ${r(b.x)} ${r(b.y)}`;
    add(a.x, a.y);
    for (let s = 1; s <= 6; s++) {
      const t = s / 6;
      const u = 1 - t;
      add(
        u * u * a.x + 2 * u * t * p.x + t * t * b.x,
        u * u * a.y + 2 * u * t * p.y + t * t * b.y
      );
    }
  }
  const last = points[points.length - 1];
  d += `L${r(last.x)} ${r(last.y)}`;
  add(last.x, last.y);
  return { d, route: { xs, ys, ls, total: ls[ls.length - 1] } };
}

/** Where the trace is at height y, and how far along it that is. */
function at(route: Route, y: number) {
  const { xs, ys, ls } = route;
  const n = ys.length - 1;
  if (y <= ys[0]) return { x: xs[0], l: 0 };
  if (y >= ys[n]) return { x: xs[n], l: ls[n] };
  let lo = 0;
  let hi = n;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ys[mid] < y) lo = mid;
    else hi = mid;
  }
  const t = ys[hi] === ys[lo] ? 0 : (y - ys[lo]) / (ys[hi] - ys[lo]);
  return { x: xs[lo] + (xs[hi] - xs[lo]) * t, l: ls[lo] + (ls[hi] - ls[lo]) * t };
}

/** Position inside `root` from layout boxes, so transforms don't throw it off. */
function offsetIn(el: HTMLElement, root: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

export function ChangelogTrace({
  entries,
  initialCount = 4,
  filters: filtersProp,
  locales,
  showControls,
  countLabel = { singular: "update", plural: "updates" },
  className = "",
  ...props
}: ChangelogTraceProps) {
  const reduced = useTimelineReducedMotion();
  const id = React.useId();
  const [filter, setFilter] = React.useState<string | null>(null);
  const [showAll, setShowAll] = React.useState(false);
  const [lit, setLit] = React.useState<Set<string>>(() => new Set());
  const listRef = React.useRef<HTMLOListElement>(null);
  const baseRef = React.useRef<SVGPathElement>(null);
  const fillRef = React.useRef<SVGPathElement>(null);
  const beadRef = React.useRef<SVGCircleElement>(null);
  const dotRefs = React.useRef(new Map<string, HTMLSpanElement>());
  const reducedRef = React.useRef(reduced);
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
  const idsKey = entries.map((e) => e.id).join("\n");
  const shouldShowControls =
    showControls ?? (filters.length > 0 || hiddenOlder > 0);

  React.useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  React.useEffect(() => {
    const list = listRef.current;
    const base = baseRef.current;
    const fill = fillRef.current;
    const bead = beadRef.current;
    if (!list || !base || !fill || !bead) return;
    let route: Route | null = null;
    let dots: { id: string; y: number }[] = [];
    let drawn = NaN;
    let frame = 0;
    let last = 0;
    let visible = false;
    let litKey = "";

    const paint = () => {
      if (!route) return;
      const top = route.ys[0];
      const end = route.ys[route.ys.length - 1];
      const y = Math.min(end, Math.max(top, drawn));
      const { x, l } = at(route, y);
      fill.style.strokeDashoffset = String(route.total - l);
      bead.style.transform = `translate(${x}px, ${y}px)`;
      bead.style.opacity = y > top + 1 && y < end - 1 ? "1" : "0";
      const now = dots.filter((d) => d.y <= y + 0.5).map((d) => d.id);
      const key = now.join(" ");
      if (key !== litKey) {
        litKey = key;
        setLit(new Set(now));
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (!route) return;
      const top = route.ys[0];
      const end = route.ys[route.ys.length - 1];
      const target = Math.min(
        end,
        Math.max(top, window.innerHeight * 0.62 - list.getBoundingClientRect().top)
      );
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (Number.isNaN(drawn)) drawn = top;
      drawn += (target - drawn) * (reducedRef.current ? 1 : 1 - Math.exp(-dt / LAG));
      if (Math.abs(target - drawn) < 0.25) drawn = target;
      paint();
      if (drawn !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };

    const run = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };

    const ids = idsKey.split("\n");
    const layout = () => {
      const end = list.offsetHeight - 8;
      const found = ids.flatMap((key) => {
        const el = dotRefs.current.get(key);
        if (!el) return [];
        const { x, y } = offsetIn(el, list);
        return [{ id: key, x, y: Math.min(y, end) }];
      });
      if (!found.length) return;
      dots = found.map(({ id: dotId, y }) => ({ id: dotId, y }));
      const { d, route: next } = trace(
        corners(found[0].x, [
          ...dots.map((dot) => dot.y),
          Math.max(end, dots[dots.length - 1].y),
        ])
      );
      route = next;
      base.setAttribute("d", d);
      fill.setAttribute("d", d);
      fill.setAttribute("pathLength", String(next.total));
      fill.style.strokeDasharray = `${next.total} ${next.total}`;
      if (Number.isNaN(drawn)) fill.style.strokeDashoffset = String(next.total);
      else paint();
      run();
    };

    const resize = new ResizeObserver(layout);
    resize.observe(list);
    list.querySelectorAll(":scope > li").forEach((li) => resize.observe(li));

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    seen.observe(list);

    window.addEventListener("scroll", run, { passive: true, capture: true });
    window.addEventListener("resize", run);
    return () => {
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("scroll", run, { capture: true });
      window.removeEventListener("resize", run);
      cancelAnimationFrame(frame);
    };
  }, [idsKey]);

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
        <div className={`w-full ${className}`} {...props}>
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
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <path
                  ref={baseRef}
                  fill="none"
                  strokeWidth={1}
                  className="stroke-[var(--color-border-strong)] opacity-40"
                />
                <path
                  ref={fillRef}
                  fill="none"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  className="stroke-[var(--color-accent)]"
                />
                <circle
                  ref={beadRef}
                  r={2.75}
                  className="fill-[var(--color-accent)]"
                  style={{
                    opacity: 0,
                    transition: reduced ? "none" : "opacity 200ms",
                  }}
                />
              </svg>

              <ol ref={listRef} className="relative">
                {entries.map((entry) => {
                  const shown = shownIds.has(entry.id);
                  const on = lit.has(entry.id);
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
                            lit={on}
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
