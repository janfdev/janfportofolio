"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { ContactDock } from "@/components/design-engineer/ContactDock";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteSubpageNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Subpage navigation"
      className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between pb-4 sm:pb-7 mb-6 sm:mb-8 border-b border-[var(--color-border)]"
    >
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 pr-2 text-[13px] font-medium text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <div className="flex items-center gap-1.5 sm:hidden">
          <ModeToggle />
          <ContactDock placement="header" align="end" />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-4 text-[13px] pt-1 sm:pt-0 border-t border-[var(--color-border-subtle)] sm:border-t-0">
        {NAV_LINKS.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href === "/work" && pathname.startsWith("/projects"));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center min-h-[44px] sm:min-h-0 px-2.5 sm:px-0 -ml-2.5 sm:ml-0 rounded-lg transition-colors",
                isActive
                  ? "font-medium text-[var(--color-fg)]"
                  : "text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)]"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
