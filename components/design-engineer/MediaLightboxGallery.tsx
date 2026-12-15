"use client";

import * as React from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { ImageViewer } from "@/components/image-viewer";
import { cn } from "@/lib/utils";

export interface MediaGalleryItem {
  src: string;
  caption: string;
  alt?: string;
}

interface MediaLightboxGalleryProps {
  title: string;
  items?: MediaGalleryItem[];
  /** @deprecated Empty galleries are hidden; kept for call-site compatibility. */
  emptyHint?: string;
  aspect?: "certificate" | "activity";
}

export function MediaLightboxGallery({
  title,
  items,
  aspect = "activity",
}: MediaLightboxGalleryProps) {
  // No photos yet: hide the whole section instead of showing an empty placeholder.
  if (!items || items.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
          {title}
        </h2>
        <span className="text-[12px] font-mono text-[var(--color-fg-secondary)]">
          {items.length} {items.length === 1 ? "photo" : "photos"}
        </span>
      </div>

      {/* Hairline Image Viewer: a thumbnail grows into the full view,
          pinch/wheel/double-tap zooms, swipe or arrows move between photos. */}
      <ImageViewer>
        <div
          className={cn(
            "grid gap-4",
            aspect === "certificate" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
          )}
        >
          {items.map((item, idx) => (
            <figure
              key={`${item.src}-${idx}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] transition-colors hover:border-[var(--color-border-strong)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg-muted)]">
                <Image
                  src={item.src}
                  alt={item.alt || item.caption}
                  fill
                  sizes={aspect === "certificate" ? "720px" : "(max-width: 640px) 100vw, 350px"}
                  className="cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  unoptimized
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-mono text-white opacity-90 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="size-3" />
                  <span>Preview</span>
                </span>
              </div>
              <figcaption className="px-4 py-2.5 text-[13px] text-[var(--color-fg-secondary)] border-t border-[var(--color-border)]">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </ImageViewer>
    </section>
  );
}
