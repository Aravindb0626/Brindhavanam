import Link from "next/link";
import {
  BedDouble,
  Camera,
  Car,
  Droplets,
  Info,
  ShieldCheck,
  Shirt,
  Sparkles,
  Utensils,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { facilitiesData, getConfirmedFacilities } from "@/data/facilities";
import type { FacilityIconName, FacilityItem } from "@/types";

const facilityIconMap: Record<FacilityIconName, LucideIcon> = {
  Wifi,
  BedDouble,
  Droplets,
  Shirt,
  Sparkles,
  ShieldCheck,
  Camera,
  Car,
  Utensils,
  Zap,
};

interface FacilitiesSectionProps {
  items?: FacilityItem[];
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

export function FacilitiesSection({
  items,
  heading = "Confirmed Hostel Facilities",
  subheading = "Only verified amenities confirmed by hostel management are displayed here.",
  compact = false,
}: FacilitiesSectionProps) {
  const confirmedItems = items ?? getConfirmedFacilities();

  return (
    <section
      id="facilities"
      className={
        compact
          ? "py-12"
          : "py-16 md:py-24 bg-ivory/75 border-y border-sand-border"
      }
    >
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        <div className="max-w-2xl">
          <span className="editorial-eyebrow text-gold">
            Amenities &amp; Services
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
            {heading}
          </h2>
          <div className="editorial-rule my-5" aria-hidden="true" />
          <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
            {subheading}
          </p>
        </div>

        {confirmedItems.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {confirmedItems.map((facility) => {
              const Icon = facilityIconMap[facility.iconName];
              return (
                <div
                  key={facility.id}
                  className="flex items-start gap-4 border border-sand-border bg-surface p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-sand-border bg-offwhite text-forest">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-normal text-charcoal">
                      {facility.name}
                    </h3>
                    <p className="mt-1 text-sm text-charcoal-muted leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 border border-sand-border bg-surface p-7 md:p-9">
            <div className="flex items-start gap-4">
              <Info
                className="mt-1 h-5 w-5 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-2xl font-normal text-charcoal">
                  Facility List Pending Owner Confirmation
                </h3>
                <p className="mt-2 max-w-2xl text-sm md:text-base text-charcoal-muted leading-relaxed">
                  To keep branch information accurate, Brindhavanam Hostel only
                  publishes amenities once confirmed for each branch. Please
                  enquire directly to verify which facilities (such as{" "}
                  {facilitiesData
                    .slice(0, 5)
                    .map((f) => f.name.toLowerCase())
                    .join(", ")}
                  , and more) are included at your preferred branch.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact#enquiry-form"
                    className="inline-flex items-center justify-center bg-forest px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite transition-colors hover:bg-forest-dark"
                  >
                    Enquire to Confirm Amenities
                  </Link>
                  <Link
                    href="/facilities"
                    className="inline-flex items-center justify-center border border-sand-border bg-offwhite px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory"
                  >
                    View Facility Checklist
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
