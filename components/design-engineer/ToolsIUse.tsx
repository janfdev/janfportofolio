"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";

interface ToolItem {
  name: string;
  icon: string;
  role: string;
  /** Monochrome icons: "light" = white artwork inverted in light mode,
      "dark" = black artwork inverted in dark mode. */
  invert?: "light" | "dark";
}

const TOOLS: ToolItem[] = [
  { name: "Next.js", icon: "/icons/nextjs.svg", role: "App Router, RSC & SSG architecture" },
  { name: "React", icon: "/icons/react.svg", role: "Interactive UI systems & hooks" },
  { name: "TypeScript", icon: "/icons/typescript.svg", role: "End-to-end strict type safety" },
  { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg", role: "Design tokens & responsive styling" },
  { name: "NestJS", icon: "/icons/nestjs.svg", role: "Modular backend services & APIs" },
  { name: "Node.js", icon: "/icons/nodejs.svg", role: "Server runtime & REST gateways" },
  { name: "Bun", icon: "/icons/bun.svg", role: "Fast JS/TS runtime & package manager", invert: "dark" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg", role: "Relational modeling & indexing" },
  { name: "Drizzle ORM", icon: "/icons/drizzle.svg", role: "Type-safe SQL schema & migrations", invert: "dark" },
  { name: "Prisma", icon: "/icons/prisma.svg", role: "Database client & schema workflow", invert: "dark" },
  { name: "Express.js", icon: "/assets/icon/expressjs_dark.svg", role: "REST APIs & middleware pipelines", invert: "light" },
  { name: "Hono", icon: "/icons/hono.svg", role: "Lightweight APIs on Bun" },
  { name: "MongoDB", icon: "/assets/icon/mongodb.svg", role: "Document storage for MERN apps" },
  { name: "Supabase", icon: "/assets/icon/supabase.svg", role: "Hosted Postgres & auth" },
  { name: "Neon", icon: "/assets/icon/neon.svg", role: "Serverless Postgres branching" },
  { name: "Cloudinary", icon: "/assets/icon/cloudinary.svg", role: "Image transforms & media CDN" },
  { name: "Gemini AI", icon: "/assets/icon/gemini.svg", role: "AI assistants & content generation" },
  { name: "Groq", icon: "/assets/icon/groq.svg", role: "Fast LLM inference (LPU)" },
  { name: "Better Auth", icon: "/assets/icon/better-auth.svg", role: "Session auth & RBAC" },
  { name: "Auth.js", icon: "/assets/icon/authjs.svg", role: "NextAuth session management" },
  { name: "shadcn/ui", icon: "/assets/icon/shadcn-ui.svg", role: "Composable UI primitives", invert: "light" },
  { name: "PHP", icon: "/assets/icon/php.svg", role: "BNSP-certified web development" },
  { name: "Git", icon: "/icons/git.svg", role: "Version control & branching" },
  { name: "GitHub", icon: "/icons/github.svg", role: "Code hosting, PRs & Actions", invert: "dark" },
  { name: "Vercel", icon: "/icons/vercel.svg", role: "Frontend deploys & previews", invert: "dark" },
  { name: "Docker", icon: "/icons/docker.svg", role: "Containerized production deploys" },
  { name: "Claude Code", icon: "/icons/claudecode.svg", role: "Autonomous coding agent workflows" },
  { name: "Antigravity", icon: "/icons/antigravity.svg", role: "Multi-agent engineering workbench" },
  { name: "Hermes Agent", icon: "/icons/hermes.svg", role: "AI agent orchestration & routing", invert: "dark" },
];

export function ToolsIUse() {
  const [activeTool, setActiveTool] = useState<ToolItem | null>(null);

  return (
    <section
      aria-labelledby="tools-title"
      className="py-10 border-t border-[var(--color-border)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
        <h2
          id="tools-title"
          className="font-serif text-[19px] sm:text-[20px] font-medium leading-[1.25] tracking-[-0.01em] text-[var(--color-fg)]"
        >
          Tools & Stack
        </h2>
        <p className="text-[13px] font-mono text-[var(--color-fg-secondary)] min-h-[20px]">
          {activeTool ? `${activeTool.name}: ${activeTool.role}` : "Hover or focus a tool to inspect"}
        </p>
      </div>

      <ul className="flex flex-wrap gap-2">
        {TOOLS.map((tool) => {
          const isActive = activeTool?.name === tool.name;
          return (
            <li key={tool.name}>
              <button
                type="button"
                onMouseEnter={() => setActiveTool(tool)}
                onMouseLeave={() => setActiveTool(null)}
                onFocus={() => setActiveTool(tool)}
                onBlur={() => setActiveTool(null)}
                aria-label={`${tool.name}: ${tool.role}`}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${
                  isActive
                    ? "border-[var(--color-border-strong)] bg-[var(--color-bg-muted)] text-[var(--color-fg)]"
                    : "border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                <span className="relative size-4 shrink-0 overflow-hidden rounded-[4px] flex items-center justify-center">
                  <Image
                    src={tool.icon}
                    alt=""
                    width={14}
                    height={14}
                    className={`size-full object-contain${
                        tool.invert === "light"
                          ? " invert dark:invert-0"
                          : tool.invert === "dark"
                            ? " dark:invert"
                            : ""
                      }`}
                    unoptimized
                  />
                </span>
                <span>{tool.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
