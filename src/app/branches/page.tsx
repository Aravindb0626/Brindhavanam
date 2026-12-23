import type { Metadata } from "next";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { CTASection } from "@/components/sections/CTASection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { JsonLd, buildAllBranchesSchema } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Our Branches in Vadapalani & Ramapuram, Chennai | Brindhavanam Hostel",
  description:
    "Compare all three Brindhavanam Hostel branches in Chennai: Vadapalani Branch 1 (room-type), Vadapalani Branch 2 (room-type), and Ramapuram (flat-type).",
  path: "/branches",
  keywords: [
    "Brindhavanam Hostel branches",
    "Hostel in Vadapalani",
    "Hostel in Ramapuram",
    "Shared accommodation in Chennai",
  ],
});

export default function BranchesPage() {
  return (
    <>
      <JsonLd data={buildAllBranchesSchema()} />

      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Our Branches", href: "/branches" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              3 Chennai Locations
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Our Hostel Branches in Vadapalani and Ramapuram
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Choose between our two room-type hostel branches in Vadapalani
              and our flat-type hostel branch in Ramapuram, Chennai.
            </p>
          </div>
        </div>
      </section>

      <BranchesSection />
      <LocationsSection />
      <CTASection />
    </>
  );
}
