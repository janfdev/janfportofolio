"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="inline-flex size-11 sm:size-10 items-center justify-center rounded-md"
      />
    );
  }

  return (
    <AnimatedThemeToggler
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      onThemeChange={setTheme}
      aria-label="Toggle theme"
      className="inline-flex size-11 sm:size-10 items-center justify-center rounded-md cursor-pointer text-neutral-800 dark:text-neutral-200 hover:bg-[var(--color-bg-hover)] transition-colors [&_svg]:size-[1.2rem]"
    />
  );
}
