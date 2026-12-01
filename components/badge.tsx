"use client";

import * as React from "react";
import { NumberRoll } from "./number-roll";
import { TextMorph } from "./text-morph";
import { EASE_OUT, useInteractionReducedMotion } from "./ui-interaction-motion";
import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: string;
  tone?: BadgeTone;
  /** Hairline only, no fill. */
  outline?: boolean;
  /** A dot before the text; kept static by default to avoid decorative pulse loops. */
  dot?: boolean | "pulse";
  /** A number instead of text: rolls, caps at `max`, folds away at 0 unless `showZero`. */
  count?: number;
  max?: number;
  showZero?: boolean;
  icon?: React.ReactNode;
  /** 20px or 24px tall. */
  size?: "sm" | "md";
}

const FILL: Record<BadgeTone, string> = {
  neutral: "bg-[var(--color-bg-muted)] text-[var(--color-fg)]",
  primary: "bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]",
  success: "bg-[var(--color-success-subtle)] text-[var(--color-success-text)]",
  warning: "bg-amber-500/12 text-amber-800 dark:text-amber-300",
  danger: "bg-red-500/10 text-red-700 dark:text-red-400",
};

const LINE: Record<BadgeTone, string> = {
  neutral:
    "bg-[var(--color-bg-subtle)] text-[var(--color-fg)] shadow-[inset_0_0_0_1px_var(--color-border-strong)]",
  primary:
    "bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-accent)_32%,transparent)]",
  success:
    "bg-[var(--color-success-subtle)] text-[var(--color-success-text)] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-success)_35%,transparent)]",
  warning:
    "text-amber-800 dark:text-amber-300 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-amber-500)_45%,transparent)]",
  danger:
    "text-red-700 dark:text-red-400 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-red-500)_40%,transparent)]",
};

const DOT: Record<BadgeTone, string> = {
  neutral: "bg-[var(--color-fg-secondary)]",
  primary: "bg-[var(--color-accent)]",
  success: "bg-[var(--color-success)]",
  warning: "bg-amber-500",
  danger: "bg-red-500",
};

export function Badge({
  children,
  tone = "neutral",
  outline,
  dot,
  count,
  max = 99,
  showZero,
  icon,
  size = "md",
  className = "",
  ...props
}: BadgeProps) {
  const reduced = useInteractionReducedMotion();
  const isCount = count !== undefined;
  const hidden = isCount && count <= 0 && !showZero;
  const sm = size === "sm";

  const badge = (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-md font-mono font-medium tabular-nums transition-[background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] [&_svg]:size-3",
        sm ? "h-5 gap-1 px-1.5 text-[11px]" : "h-6 gap-1.5 px-2 text-[11.5px]",
        isCount ? (sm ? "min-w-5 justify-center" : "min-w-6 justify-center") : "",
        outline ? LINE[tone] : FILL[tone],
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
          <span
            className={`relative size-1.5 rounded-full transition-colors duration-300 ${DOT[tone]}`}
          />
        </span>
      )}
      {icon}
      {isCount ? (
        count > max ? (
          <span>
            <NumberRoll value={max} />+
          </span>
        ) : (
          <NumberRoll value={Math.max(0, count)} />
        )
      ) : (
        children && <TextMorph>{children}</TextMorph>
      )}
    </span>
  );

  if (!isCount) return badge;

  return (
    <span
      className="inline-grid"
      aria-hidden={hidden || undefined}
      style={{
        gridTemplateColumns: hidden ? "0fr" : "1fr",
        opacity: hidden ? 0 : 1,
        scale: hidden && !reduced ? "0.6" : "1",
        transition: reduced
          ? "none"
          : `grid-template-columns 320ms ${EASE_OUT}, opacity 200ms ${EASE_OUT}, scale 320ms ${EASE_OUT}`,
      }}
    >
      <span className="min-w-0 overflow-hidden">{badge}</span>
    </span>
  );
}

export default Badge;
