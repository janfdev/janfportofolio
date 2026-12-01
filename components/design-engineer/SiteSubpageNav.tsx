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
      className="flex items-center justify-between gap-4 pb-8 mb-8 border-b border-[var(--color-border)]"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-[13px] font-medium text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Home</span>
      </Link>

      <div className="flex items-center gap-3.5">
        <div className="flex items-center gap-3.5 text-[13px]">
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
                  "transition-colors",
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

        <div className="flex items-center gap-1.5 sm:hidden">
          <ModeToggle />
          <ContactDock placement="header" align="end" />
        </div>
      </div>
    </nav>
  );
}
