import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { branchesData } from "@/data/branches";
import { facilitiesData } from "@/data/facilities";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Hostel Facilities | Brindhavanam Hostel, Chennai",
  description:
    "View confirmed amenities and facilities at Brindhavanam Hostel in Vadapalani and Ramapuram, Chennai, or enquire directly with management.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Facilities", href: "/facilities" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Amenities Overview
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Hostel Facilities &amp; Branch Amenities
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Only facilities explicitly confirmed by the hostel owner are
              marked as verified. Use the checklist below when speaking with
              management about your preferred branch.
            </p>
          </div>
        </div>
      </section>

      <FacilitiesSection />

      {/* Owner Verification Checklist */}
      <section className="py-14 md:py-20 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              Facility Verification Status by Item
            </h2>
            <p className="mt-2 text-sm md:text-base text-charcoal-muted">
              Management can confirm each facility per branch in{" "}
              <code className="rounded bg-ivory px-1.5 py-0.5 text-xs text-forest">
                src/data/facilities.ts
              </code>
              . Prospective residents can also confirm any item directly on
              WhatsApp.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-sand-border bg-surface shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-sand-border bg-ivory/70 text-xs uppercase tracking-wider text-forest">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Facility</th>
                    <th className="px-5 py-3.5 font-semibold">Status</th>
                    <th className="px-5 py-3.5 font-semibold">
                      Confirmed Branches
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-border/80">
                  {facilitiesData.map((item) => {
                    const branchNames = item.branchIds
                      .map(
                        (id) =>
                          branchesData.find((b) => b.id === id)?.shortName
                      )
                      .filter(Boolean)
                      .join(", ");

                    return (
                      <tr key={item.id}>
                        <td className="px-5 py-4 font-medium text-charcoal">
                          {item.name}
                        </td>
                        <td className="px-5 py-4">
                          {item.confirmed ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
                              <CheckCircle2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Confirmed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-xs font-medium text-charcoal-muted border border-sand-border">
                              <Clock
                                className="h-3.5 w-3.5 text-gold"
                                aria-hidden="true"
                              />
                              Pending Confirmation
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-charcoal-muted">
                          {item.confirmed && branchNames
                            ? branchNames
                            : "Confirm on enquiry"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-semibold text-offwhite transition-colors hover:bg-forest-dark"
            >
              Ask Management About Facilities
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
