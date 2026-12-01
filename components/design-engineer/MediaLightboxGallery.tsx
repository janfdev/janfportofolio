"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, ZoomIn, ZoomOut, X } from "lucide-react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem && !dialog.open) {
      dialog.showModal();
    } else if (!activeItem && dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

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

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="media-lightbox-title"
        onClose={() => {
          setActiveItem(null);
          setIsZoomed(false);
        }}
        className="m-auto w-[min(92vw,800px)] max-w-none bg-transparent p-0 text-[var(--color-fg)] border-0 overflow-visible"
      >
        {activeItem && (
          <div className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h1
                id="media-lightbox-title"
                className="text-[14px] sm:text-[15px] font-medium text-[var(--color-fg)] leading-snug"
              >
                {activeItem.caption}
              </h1>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  aria-label={isZoomed ? "Zoom out image" : "Zoom in image"}
                  className="flex size-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors cursor-pointer"
                >
                  {isZoomed ? (
                    <ZoomOut className="size-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="size-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close image preview"
                  className="flex size-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-[var(--color-fg-secondary)] hover:text-[var(--color-fg)] transition-colors cursor-pointer"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative w-full aspect-[16/10] overflow-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] flex items-center justify-center">
              <Image
                src={activeItem.src}
                alt={activeItem.alt || activeItem.caption}
                width={1200}
                height={750}
                className={cn(
                  "w-full h-auto object-contain transition-transform duration-200",
                  isZoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                )}
                onClick={() => setIsZoomed((z) => !z)}
                unoptimized
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
