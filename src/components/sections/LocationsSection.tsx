import Link from "next/link";
import { MapPin } from "lucide-react";
import { branchesData } from "@/data/branches";
import { TrackedDirectionsButton } from "@/components/ui/TrackedActions";

export function LocationsSection() {
  return (
    <section id="locations" className="py-16 md:py-24 bg-offwhite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="editorial-eyebrow text-gold">
            Chennai Locations
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Find Our Three Branches
          </h2>
          <div className="editorial-rule my-5" aria-hidden="true" />
          <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
            Exact street addresses and Google Maps directions links are shown
            for each branch once verified by management.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {branchesData.map((branch) => {
            const fullAddress = branch.address.isConfigured
              ? [
                  branch.address.line1,
                  branch.address.landmark,
                  `${branch.address.area}, ${branch.address.city}`,
                  `${branch.address.state}${branch.address.pincode ? ` – ${branch.address.pincode}` : ""}`,
                ]
                  .filter(Boolean)
                  .join(", ")
              : `${branch.address.area}, ${branch.address.city}, ${branch.address.state} (Exact street address pending configuration)`;

            return (
              <div
                key={branch.id}
                className="flex h-full flex-col justify-between border border-sand-border bg-surface p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{branch.location}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-normal text-charcoal">
                    {branch.shortName}
                  </h3>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-charcoal-muted">
                    {branch.accommodationLabel}
                  </p>
                  <div className="editorial-rule my-3" aria-hidden="true" />
                  <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed">
                    {fullAddress}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2 pt-3 border-t border-sand-border/70">
                  <TrackedDirectionsButton
                    mapsUrl={branch.mapsUrl}
                    branchId={branch.id}
                    className="py-2 text-[10px]"
                  />
                  <Link
                    href={`/branches/${branch.slug}`}
                    className="inline-flex items-center justify-center border border-sand-border bg-offwhite px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-ivory"
                  >
                    Branch Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
