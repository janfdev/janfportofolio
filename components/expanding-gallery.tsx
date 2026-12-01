'use client';

import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GalleryViewer } from './gallery-viewer';
import { GalleryPicture, type GalleryImage } from './gallery-picture';
import { INTERACTION_FOCUS } from './ui-interaction-motion';
import { NumberRoll } from './number-roll';

export type { GalleryImage } from './gallery-picture';

export interface ExpandingGalleryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  images: GalleryImage[];
  label?: string;
  onImageChange?: (image: GalleryImage | null) => void;
}

/** An image keeps its identity from the thumbnail to the viewer and back. */
export function ExpandingGallery({ images, label = 'Selected work', onImageChange, className = '', ...props }: ExpandingGalleryProps) {
  const [selected, setSelected] = React.useState<string | null>(null);
  const frames = React.useRef(new Map<string, HTMLDivElement>());
  const triggers = React.useRef(new Map<string, HTMLButtonElement>());
  const [openingRect, setOpeningRect] = React.useState<DOMRect | null>(null);
  const index = images.findIndex((image) => image.id === selected);
  const visible = index >= 0;

  const select = (next: number) => {
    const image = images[next];
    if (!image) return;
    if (selected === null) setOpeningRect(frames.current.get(image.id)?.getBoundingClientRect() ?? null);
    setSelected(image.id);
    onImageChange?.(image);
  };
  const close = () => {
    setSelected(null);
    setOpeningRect(null);
    onImageChange?.(null);
    // Focus returns to the thumbnail of the image you were on, including after browsing.
    triggers.current.get(selected ?? '')?.focus({ preventScroll: true });
  };

  const isSingle = images.length === 1;

  return (
    <div className={`w-full text-[var(--color-fg)] ${className}`} {...props}>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <span className="text-[12px] font-mono font-medium text-[var(--color-fg-secondary)] uppercase tracking-wider">{label}</span>
        <span className="font-mono text-[11px] text-[var(--color-fg-secondary)]">
          {isSingle ? "Click image to expand" : <><NumberRoll value={images.length} format={{ minimumIntegerDigits: 2 }} /> studies</>}
        </span>
      </div>
      <div className={isSingle ? "grid grid-cols-1" : "grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4"}>
        {images.map((image, i) => (
          <button key={image.id} type="button" aria-label={`Expand ${image.title}`} aria-haspopup="dialog"
            ref={(el) => { if (el) triggers.current.set(image.id, el); else triggers.current.delete(image.id); }}
            onClick={() => select(i)} className={`group min-w-0 cursor-zoom-in rounded-2xl text-left ${INTERACTION_FOCUS}`}>
            <div ref={(el) => { if (el) frames.current.set(image.id, el); else frames.current.delete(image.id); }}
              className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] shadow-sm" style={{ aspectRatio: `${Math.max(1, image.width)} / ${Math.max(1, image.height)}`, visibility: visible && selected === image.id ? 'hidden' : undefined }}>
              <div className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transform-none">
                <GalleryPicture key={image.src} image={image} eager={i === 0} />
              </div>
              <span className="absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/90 text-[var(--color-fg)] shadow-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
            </div>
            {!isSingle && (
              <>
                <span className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
                  <span className="truncate text-[12px] font-medium">{image.title}</span>
                  <span className="font-mono text-[10px] text-[var(--color-fg-secondary)]">{String(i + 1).padStart(2, '0')}</span>
                </span>
                {image.meta && <span className="mt-0.5 block truncate px-0.5 text-[11px] text-[var(--color-fg-secondary)]">{image.meta}</span>}
              </>
            )}
          </button>
        ))}
      </div>
      {visible && <GalleryViewer images={images} index={index} label={label} openingRect={openingRect} getOrigin={(id) => frames.current.get(id)} onSelect={select} onClose={close} />}
    </div>
  );
}
