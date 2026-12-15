import Image from "next/image";
import { resolveTechFromTag } from "@/lib/data/tech-icons";

/**
 * Tech-stack chips with svgl.app brand icons (public/assets/icon/).
 * Labels without a known icon render as plain text chips.
 */
export function TechChips({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const tech = resolveTechFromTag(item);
        return (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[12px] font-mono text-[var(--color-fg)]"
          >
            {tech?.src && (
              <Image
                src={tech.src}
                alt=""
                width={14}
                height={14}
                unoptimized
                aria-hidden="true"
                className={`size-3.5 shrink-0 object-contain${tech.invertInLight ? " invert dark:invert-0" : ""}${tech.invertInDark ? " dark:invert" : ""}${tech.rounded ? " rounded-[3px]" : ""}`}
              />
            )}
            <span>{item}</span>
          </span>
        );
      })}
    </div>
  );
}
