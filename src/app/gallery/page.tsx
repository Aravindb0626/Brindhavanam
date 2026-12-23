import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { galleryData } from "@/data/gallery";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery | Brindhavanam Hostel, Chennai",
  description:
    "Browse photos across Vadapalani Branch 1, Vadapalani Branch 2, Ramapuram Branch, bedrooms, flat interiors, and common spaces at Brindhavanam Hostel.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Gallery", href: "/gallery" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Hostel Photographs
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Brindhavanam Hostel Photo Gallery
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Filter photographs by branch or room type, and click any image to
              open the full-screen viewer with keyboard arrow navigation.
              Current images are replaceable hospitality placeholders until
              genuine hostel photographs are supplied.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ImageGallery images={galleryData} showFilters={true} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
