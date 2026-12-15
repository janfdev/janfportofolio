"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MagnifyingDock, type DockItem } from "./magnifying-dock";
import { DATA } from "../lib/data/resume";
import { SvglGitHub, SvglLinkedIn } from "./design-engineer/SvglIcons";
import {
  IconoirHome,
  IconoirSuitcase,
  IconoirUser,
  IconoirMail,
} from "./design-engineer/IconoirIcons";

/** Iconoir dock icons with a muted jewel-tone tint per destination. */
const NAV_ITEMS: { href: string; label: string; Icon: typeof IconoirHome; color: string }[] = [
  { href: "/", label: "Home", Icon: IconoirHome, color: "#0284c7" },
  { href: "/work", label: "Work", Icon: IconoirSuitcase, color: "#7c3aed" },
  { href: "/about", label: "About", Icon: IconoirUser, color: "#059669" },
  { href: "/contact", label: "Contact", Icon: IconoirMail, color: "#d97706" },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const activeHref =
    pathname === "/"
      ? "/"
      : pathname.startsWith("/projects") || pathname.startsWith("/work")
        ? "/work"
        : (NAV_ITEMS.find((item) => item.href !== "/" && pathname.startsWith(item.href))
            ?.href ?? "/");

  const items: DockItem[] = [
    ...NAV_ITEMS.map((item) => ({
      id: item.href,
      label: item.label,
      icon: <item.Icon className="dark:brightness-150" style={{ color: item.color }} />,
    })),
    {
      id: "github",
      label: "GitHub",
      icon: <SvglGitHub />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: <SvglLinkedIn className="rounded-[3px]" />,
    },
  ];

  const handleValueChange = (id: string) => {
    if (id === "github") {
      window.open(DATA.contact.social.GitHub.url, "_blank", "noopener,noreferrer");
    } else if (id === "linkedin") {
      window.open(DATA.contact.social.LinkedIn.url, "_blank", "noopener,noreferrer");
    } else {
      router.push(id);
    }
  };

  return (
    <nav
      aria-label="Primary dock"
      className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center pointer-events-none px-3"
    >
      <MagnifyingDock
        items={items}
        value={activeHref}
        onValueChange={handleValueChange}
        label="Primary"
        size={44}
        magnification={1.55}
        className="pointer-events-auto max-w-[420px] [&>div:first-child]:shadow-[var(--shadow-float)] [&>div:first-child]:backdrop-blur-md"
      />
    </nav>
  );
}
