export interface TechIconMeta {
  key: string;
  label: string;
  src: string;
  /** True for monochrome white SVGs (*_dark.svg) that need inversion in Light Mode. */
  invertInLight?: boolean;
  /** True for black line icons (Iconoir) that need inversion in Dark Mode. */
  invertInDark?: boolean;
  rounded?: boolean;
}

const TECH_REGISTRY: Record<string, TechIconMeta> = {
  nextjs: {
    key: "nextjs",
    label: "Next.js",
    src: "/assets/icon/nextjs.svg",
  },
  react: {
    key: "react",
    label: "React",
    src: "/assets/icon/react_dark.svg",
  },
  tailwindcss: {
    key: "tailwindcss",
    label: "Tailwind CSS",
    src: "/assets/icon/tailwindcss.svg",
  },
  nodejs: {
    key: "nodejs",
    label: "Node.js",
    src: "/assets/icon/nodejs.svg",
  },
  expressjs: {
    key: "expressjs",
    label: "Express.js",
    src: "/assets/icon/expressjs_dark.svg",
    invertInLight: true,
  },
  prisma: {
    key: "prisma",
    label: "Prisma ORM",
    src: "/assets/icon/prisma_dark.svg",
    invertInLight: true,
  },
  "drizzle-orm": {
    key: "drizzle-orm",
    label: "Drizzle ORM",
    src: "/assets/icon/drizzle-orm.svg",
  },
  mongodb: {
    key: "mongodb",
    label: "MongoDB",
    src: "/assets/icon/mongodb.svg",
  },
  supabase: {
    key: "supabase",
    label: "Supabase",
    src: "/assets/icon/supabase.svg",
  },
  neon: {
    key: "neon",
    label: "Neon Postgres",
    src: "/assets/icon/neon.svg",
  },
  postgresql: {
    key: "postgresql",
    label: "PostgreSQL",
    src: "/assets/icon/postgresql.svg",
  },
  "better-auth": {
    key: "better-auth",
    label: "Better Auth",
    src: "/assets/icon/better-auth.svg",
    rounded: true,
  },
  nextauth: {
    key: "nextauth",
    label: "NextAuth",
    src: "/assets/icon/authjs.svg",
  },
  gemini: {
    key: "gemini",
    label: "Gemini AI",
    src: "/assets/icon/gemini.svg",
  },
  groq: {
    key: "groq",
    label: "Groq LPU",
    src: "/assets/icon/groq.svg",
    rounded: true,
  },
  cloudinary: {
    key: "cloudinary",
    label: "Cloudinary",
    src: "/assets/icon/cloudinary.svg",
  },
  "shadcn-ui": {
    key: "shadcn-ui",
    label: "shadcn/ui",
    src: "/assets/icon/shadcn-ui.svg",
    invertInLight: true,
  },
  swagger: {
    key: "swagger",
    label: "Swagger",
    src: "/assets/icon/swagger.svg",
  },
  php: {
    key: "php",
    label: "PHP",
    src: "/assets/icon/php.svg",
    invertInDark: true,
  },
  typescript: {
    key: "typescript",
    label: "TypeScript",
    src: "/assets/icon/typescript.svg",
  },
  nestjs: {
    key: "nestjs",
    label: "NestJS",
    src: "/assets/icon/nestjs.svg",
  },
  // Generic skill icons from iconoir.com (line icons, black stroke)
  "iconoir-rocket": {
    key: "iconoir-rocket",
    label: "Product Development",
    src: "/assets/icon/iconoir-rocket.svg",
    invertInDark: true,
  },
  "iconoir-graph-up": {
    key: "iconoir-graph-up",
    label: "Business Model Validation",
    src: "/assets/icon/iconoir-graph-up.svg",
    invertInDark: true,
  },
  "iconoir-presentation": {
    key: "iconoir-presentation",
    label: "Pitching",
    src: "/assets/icon/iconoir-presentation.svg",
    invertInDark: true,
  },
  "iconoir-design-nib": {
    key: "iconoir-design-nib",
    label: "UI/UX Design",
    src: "/assets/icon/iconoir-design-nib.svg",
    invertInDark: true,
  },
  "iconoir-code-brackets": {
    key: "iconoir-code-brackets",
    label: "Web Development",
    src: "/assets/icon/iconoir-code-brackets.svg",
    invertInDark: true,
  },
};

const TAG_TO_KEY: Record<string, string> = {
  "next.js": "nextjs",
  nextjs: "nextjs",
  react: "react",
  "react 19": "react",
  "drizzle orm": "drizzle-orm",
  drizzle: "drizzle-orm",
  "neon postgres": "neon",
  neon: "neon",
  "better-auth": "better-auth",
  "better auth": "better-auth",
  "gemini ai": "gemini",
  "google gemini ai": "gemini",
  gemini: "gemini",
  groq: "groq",
  "groq lpu": "groq",
  cloudinary: "cloudinary",
  "shadcn/ui": "shadcn-ui",
  tailwind: "tailwindcss",
  "tailwind css": "tailwindcss",
  "express.js": "expressjs",
  express: "expressjs",
  "node.js": "nodejs",
  nodejs: "nodejs",
  "prisma orm": "prisma",
  prisma: "prisma",
  postgresql: "postgresql",
  postgres: "postgresql",
  swagger: "swagger",
  nextauth: "nextauth",
  "auth.js": "nextauth",
  mongodb: "mongodb",
  supabase: "supabase",
  php: "php",
  typescript: "typescript",
  nestjs: "nestjs",
  "react.js": "react",
  "product development": "iconoir-rocket",
  "business model validation": "iconoir-graph-up",
  pitching: "iconoir-presentation",
  "ui/ux design": "iconoir-design-nib",
  "ux design": "iconoir-design-nib",
  "web development": "iconoir-code-brackets",
};

function iconKeyFromPath(iconPath: string): string {
  const filename =
    iconPath
      .split("/")
      .pop()
      ?.replace(/\.(svg|png|webp|jpg)$/i, "") ?? "";
  return filename.replace(/(_dark|_light)$/i, "").toLowerCase();
}

export function resolveTechFromPath(iconPath: string): TechIconMeta {
  const rawKey = iconKeyFromPath(iconPath);
  const aliased = rawKey === "authjs" ? "nextauth" : rawKey;
  if (TECH_REGISTRY[aliased]) {
    return TECH_REGISTRY[aliased];
  }
  const fallbackLabel = rawKey.charAt(0).toUpperCase() + rawKey.slice(1);
  return {
    key: rawKey,
    label: fallbackLabel,
    src: iconPath,
  };
}

export function resolveTechFromTag(tag: string): TechIconMeta | null {
  const key = TAG_TO_KEY[tag.trim().toLowerCase()];
  if (!key || !TECH_REGISTRY[key]) return null;
  return {
    ...TECH_REGISTRY[key],
    label: tag,
  };
}

/** Merges `tags` and `tagsIcon` without duplicating technologies, keeping tag labels authoritative. */
export function getProjectTechStack(
  tags: readonly string[],
  tagsIcon: readonly string[] = []
): TechIconMeta[] {
  const result: TechIconMeta[] = [];
  const seenKeys = new Set<string>();

  for (const tag of tags) {
    const meta = resolveTechFromTag(tag);
    if (meta) {
      seenKeys.add(meta.key);
      result.push(meta);
    } else {
      result.push({ key: tag.toLowerCase(), label: tag, src: "" });
    }
  }

  for (const iconPath of tagsIcon) {
    const meta = resolveTechFromPath(iconPath);
    if (!seenKeys.has(meta.key)) {
      seenKeys.add(meta.key);
      result.push(meta);
    }
  }

  return result;
}
