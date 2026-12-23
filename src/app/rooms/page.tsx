import type { Metadata } from "next";
import { CTASection } from "@/components/sections/CTASection";
import { RoomsFilterCatalog } from "@/components/sections/RoomsFilterCatalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Room Types & Sharing Options in Vadapalani & Ramapuram | Brindhavanam Hostel",
  description:
    "Browse single sharing, 2-sharing, 4-sharing, 6-sharing, and 8-sharing hostel rooms in Vadapalani alongside flat-type accommodation in Ramapuram, Chennai.",
  path: "/rooms",
  keywords: [
    "Sharing rooms in Vadapalani",
    "Single-sharing hostel in Vadapalani",
    "2-sharing hostel in Vadapalani",
    "4-sharing hostel in Vadapalani",
    "Flat-type hostel in Ramapuram",
  ],
});

export default function RoomsPage() {
  return (
    <>
      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Rooms", href: "/rooms" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Accommodation Configurations
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Hostel Rooms &amp; Flat-Type Accommodation
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Filter by branch, accommodation format, or sharing tier. All
              configurations display &ldquo;Enquire for Pricing and
              Availability&rdquo; so you receive accurate, up-to-date details
              directly from management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RoomsFilterCatalog />
        </div>
      </section>

      <CTASection />
    </>
  );
}
