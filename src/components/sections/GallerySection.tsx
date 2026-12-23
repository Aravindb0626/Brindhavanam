import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { galleryData } from "@/data/gallery";

export function GallerySection() {
  const previewImages = galleryData.slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-ivory/75 border-y border-sand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="editorial-eyebrow text-gold">Photo Gallery</span>
            <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
              Inside Our Rooms &amp; Common Spaces
            </h2>
            <div className="editorial-rule my-5" aria-hidden="true" />
            <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
              Preview placeholder hospitality photos representing room-type and
              flat-type spaces. Genuine owner photographs will be updated here.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-2 bg-forest px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite transition-colors hover:bg-forest-dark shrink-0"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewImages.map((img) => (
            <figure
              key={img.id}
              className="flex h-full flex-col overflow-hidden border border-sand-border bg-surface"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 text-xs text-charcoal-muted">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
