"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import { ImageIcon, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog } from "@/components/hairline/dialog";
import { cn } from "@/lib/utils";

export interface MediaGalleryItem {
  src: string;
  caption: string;
  alt?: string;
}

interface MediaLightboxGalleryProps {
  title: string;
  items?: MediaGalleryItem[];
  emptyHint: string;
  aspect?: "certificate" | "activity";
}

export function MediaLightboxGallery({
  title,
  items,
  emptyHint,
  aspect = "activity",
}: MediaLightboxGalleryProps) {
  const [activeItem, setActiveItem] = useState<MediaGalleryItem | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const hasItems = Boolean(items && items.length > 0);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-mono uppercase tracking-wider text-[var(--color-fg-secondary)]">
          {title}
        </h2>
        {hasItems && (
          <span className="text-[12px] font-mono text-[var(--color-fg-secondary)]">
            {items!.length} {items!.length === 1 ? "photo" : "photos"}
          </span>
        )}
      </div>

      {!hasItems ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-bg-subtle)] p-6 text-center">
          <ImageIcon className="size-5 text-[var(--color-fg-secondary)]" aria-hidden="true" />
          <p className="text-[13px] text-[var(--color-fg-secondary)] max-w-md leading-relaxed">
            {emptyHint}
          </p>
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-4",
            aspect === "certificate" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
          )}
        >
          {items!.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setActiveItem(item)}
              aria-label={`Open full preview: ${item.caption}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-left transition-colors hover:border-[var(--color-border-strong)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg-muted)]">
                <Image
                  src={item.src}
                  alt={item.alt || item.caption}
                  fill
                  sizes={aspect === "certificate" ? "720px" : "(max-width: 640px) 100vw, 350px"}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  unoptimized
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-mono text-white opacity-90 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="size-3" aria-hidden="true" />
                  <span>Preview</span>
                </span>
              </div>
              <div className="px-4 py-2.5 text-[13px] text-[var(--color-fg-secondary)] border-t border-[var(--color-border)]">
                {item.caption}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Hairline UI Dialog lightbox: click a photo for the detail popup */}
      <Dialog
        open={activeItem !== null}
        onOpenChange={(open) => {
          if (!open) {
            setActiveItem(null);
            setIsZoomed(false);
          }
        }}
        title={activeItem?.caption ?? title}
        size="lg"
      >
        {activeItem && (
          <div className="flex flex-col gap-3">
            <div className="relative w-full overflow-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt || activeItem.caption}
                width={1280}
                height={904}
                className={cn(
                  "w-full h-auto object-contain transition-transform duration-200",
                  isZoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                )}
                onClick={() => setIsZoomed((z) => !z)}
                unoptimized
              />
            </div>
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? "Zoom out image" : "Zoom in image"}
              className="inline-flex items-center gap-1.5 self-end rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3 py-1.5 text-[12px] font-mono text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors cursor-pointer"
            >
              {isZoomed ? (
                <ZoomOut className="size-3.5" aria-hidden="true" />
              ) : (
                <ZoomIn className="size-3.5" aria-hidden="true" />
              )}
              <span>{isZoomed ? "Zoom out" : "Zoom in"}</span>
            </button>
          </div>
        )}
      </Dialog>
    </section>
  );
}
