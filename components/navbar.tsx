"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dock, DockIcon } from "./ui/dock";
import { Separator } from "./ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { DATA } from "../lib/data/resume";
import {
  SvglGitHub,
  SvglLinkedIn,
} from "./design-engineer/SvglIcons";
import {
  IconoirHome,
  IconoirSuitcase,
  IconoirUser,
  IconoirMail,
} from "./design-engineer/IconoirIcons";

/** Iconoir dock icons with a muted jewel-tone tint per destination. */
const DOCK_ICONS: Record<
  string,
  { Icon: typeof IconoirHome; color: string }
> = {
  "/": { Icon: IconoirHome, color: "#0ea5e9" },
  "/work": { Icon: IconoirSuitcase, color: "#8b5cf6" },
  "/about": { Icon: IconoirUser, color: "#10b981" },
  "/contact": { Icon: IconoirMail, color: "#f59e0b" },
};
import { cn } from "../lib/utils";

const dockItemClass =
  "relative flex size-full items-center justify-center rounded-xl text-[var(--color-fg-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-fg)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav
      aria-label="Primary dock"
      className="fixed inset-x-0 bottom-5 z-40 flex justify-center pointer-events-none"
    >
      <TooltipProvider delayDuration={150}>
        <Dock
          direction="middle"
          iconSize={48}
          iconMagnification={60}
          iconDistance={120}
          className="pointer-events-auto mt-0 h-[58px] w-fit max-w-[calc(100vw-24px)] overflow-visible rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/90 px-2 flex items-center gap-0.5 backdrop-blur-md shadow-[var(--shadow-float)]"
        >
          {DATA.navbar.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  (item.href === "/work" && pathname.startsWith("/projects"));

            const dockIcon = DOCK_ICONS[item.href];
            const NavIcon = dockIcon?.Icon ?? item.icon;

            return (
              <DockIcon key={item.href}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        dockItemClass,
                        isActive &&
                          "shadow-[0_0_0_1px_var(--color-border)]"
                      )}
                      style={
                        isActive && dockIcon
                          ? { backgroundColor: `${dockIcon.color}1f` }
                          : undefined
                      }
                    >
                      <NavIcon
                        className="size-[18px]"
                        style={dockIcon ? { color: dockIcon.color } : undefined}
                      />
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 size-1 rounded-full"
                          style={{
                            backgroundColor:
                              dockIcon?.color ?? "var(--color-accent)",
                          }}
                        />
                      )}
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            );
          })}

          <Separator
            orientation="vertical"
            className="mx-1 h-6 bg-[var(--color-border)]"
          />

          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (@janfdev)"
                  className={dockItemClass}
                >
                  <SvglGitHub className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>GitHub</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>

          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (Rizqi Noor Fauzan)"
                  className={dockItemClass}
                >
                  <SvglLinkedIn className="size-4 rounded-[3px]" />
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>LinkedIn</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        </Dock>
      </TooltipProvider>
    </nav>
  );
}
