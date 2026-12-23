"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryCategories } from "@/data/gallery";
import { cn } from "@/lib/utils";
import type { GalleryCategory, GalleryImage } from "@/types";

interface ImageGalleryProps {
  images: GalleryImage[];
  showFilters?: boolean;
}

export function ImageGallery({
  images,
  showFilters = true,
}: ImageGalleryProps) {
  const availableCategories = useMemo<GalleryCategory[]>(() => {
    return galleryCategories.filter((category) => {
      if (category === "All") return images.length > 0;
      return images.some((img) => img.categories.includes(category));
    });
  }, [images]);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return images;
    return images.filter((img) => img.categories.includes(activeCategory));
  }, [activeCategory, images]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <div>
      {showFilters && availableCategories.length > 1 && (
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mb-8 flex flex-wrap gap-2"
        >
          {availableCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-xs md:text-sm font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-forest text-offwhite shadow-xs"
                    : "border border-sand-border bg-surface text-charcoal hover:bg-ivory"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredImages.map((image, idx) => (
          <figure
            key={image.id}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-surface shadow-xs"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open larger view of ${image.caption}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-ivory text-left cursor-pointer"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/70 text-offwhite opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="px-4 py-3 text-xs md:text-sm text-charcoal-muted">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-xs"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-surface p-3 md:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <p className="text-sm font-medium text-charcoal">
                {activeImage.caption}{" "}
                <span className="text-xs text-charcoal-muted">
                  ({lightboxIndex + 1} of {filteredImages.length})
                </span>
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand-border bg-ivory text-charcoal hover:bg-forest hover:text-offwhite cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-ivory">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                sizes="(max-width: 1024px) 95vw, 900px"
                className="h-full w-full object-contain bg-charcoal/95"
              />
            </div>

            {filteredImages.length > 1 && (
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sand-border bg-ivory px-4 py-2 text-xs md:text-sm font-semibold text-forest hover:bg-forest hover:text-offwhite cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sand-border bg-ivory px-4 py-2 text-xs md:text-sm font-semibold text-forest hover:bg-forest hover:text-offwhite cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
