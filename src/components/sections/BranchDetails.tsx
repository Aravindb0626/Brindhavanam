import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  MapPin,
} from "lucide-react";
import { getConfirmedFacilitiesForBranch } from "@/data/facilities";
import { getRelatedBranches } from "@/data/branches";
import { roomsData } from "@/data/rooms";
import { siteConfig } from "@/data/site";
import { resolvePhoneNumber } from "@/lib/whatsapp";
import { Accordion } from "@/components/ui/Accordion";
import { BranchCard } from "@/components/ui/BranchCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import {
  TrackedCallButton,
  TrackedDirectionsButton,
} from "@/components/ui/TrackedActions";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { BranchViewTracker } from "@/components/seo/BranchViewTracker";
import type { Branch } from "@/types";

interface BranchDetailsProps {
  branch: Branch;
}

export function BranchDetails({ branch }: BranchDetailsProps) {
  const confirmedFacilities = getConfirmedFacilitiesForBranch(branch.id);
  const confirmedRooms = branch.roomTypes
    .map((id) => roomsData.find((room) => room.id === id))
    .filter((room): room is NonNullable<typeof room> => Boolean(room));

  const relatedBranches = getRelatedBranches(branch.slug);
  const effectivePhone = resolvePhoneNumber(branch.id);

  const formattedAddress = branch.address.isConfigured
    ? [
        branch.address.line1,
        branch.address.landmark,
        `${branch.address.area}, ${branch.address.city}`,
        `${branch.address.state}${branch.address.pincode ? ` – ${branch.address.pincode}` : ""}`,
      ]
        .filter(Boolean)
        .join(", ")
    : `${branch.address.area}, ${branch.address.city}, ${branch.address.state} (Exact street address pending owner update)`;

  return (
    <>
      <BranchViewTracker branchId={branch.id} />

      {/* Page Header */}
      <section className="border-b border-sand-border bg-ivory/65 py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Our Branches", href: "/branches" },
              { name: branch.shortName, href: `/branches/${branch.slug}` },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sand-border bg-surface px-3.5 py-1 text-xs font-semibold text-forest">
                <Building2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{branch.accommodationLabel}</span>
                <span aria-hidden="true" className="text-gold">
                  ·
                </span>
                <span>{branch.location}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                {branch.name}
              </h1>

              <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
                {branch.tagline}
              </p>

              <ul className="mt-6 space-y-2">
                {branch.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2.5 text-sm text-charcoal"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  branchId={branch.id}
                  branchName={branch.name}
                  label={`Enquire for ${branch.shortName}`}
                />
                <TrackedCallButton
                  phone={effectivePhone}
                  phoneDisplay={
                    branch.phone ? branch.phone : siteConfig.contact.phoneDisplay
                  }
                  branchId={branch.id}
                />
                <TrackedDirectionsButton
                  mapsUrl={branch.mapsUrl}
                  branchId={branch.id}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-sand-border bg-surface p-2 shadow-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ivory">
                  <Image
                    src={branch.heroImage.src}
                    alt={branch.heroImage.alt}
                    width={branch.heroImage.width}
                    height={branch.heroImage.height}
                    preload={true}
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full object-cover"
                  />
                  {branch.heroImage.isPlaceholder && (
                    <span className="absolute bottom-3 right-3 rounded-md bg-charcoal/75 px-2 py-0.5 text-[10px] font-medium text-offwhite">
                      Placeholder Photo
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Column */}
      <section className="py-14 md:py-20 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-14 lg:col-span-7">
              {/* Branch Overview */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  Branch Overview
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-charcoal-muted">
                  {branch.overviewParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Hostel Photographs */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  Branch Photographs
                </h2>
                <p className="mt-2 text-sm text-charcoal-muted">
                  Representative hospitality photos. Replace with genuine
                  on-site photos of {branch.shortName} when supplied by
                  management.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {branch.images.map((img, idx) => (
                    <figure
                      key={`${img.src}-${idx}`}
                      className="overflow-hidden rounded-2xl border border-sand-border bg-surface shadow-2xs"
                    >
                      <div className="relative aspect-[4/3] w-full bg-ivory">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, 350px"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="px-3.5 py-2.5 text-xs text-charcoal-muted">
                        {img.alt}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              {/* Confirmed Room Configurations */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  Accommodation &amp; Room Configurations
                </h2>
                <div className="mt-4 rounded-2xl border border-sand-border bg-surface p-6 shadow-2xs">
                  <div className="flex items-center justify-between gap-4 border-b border-sand-border pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                        Accommodation Type
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-forest">
                        {branch.accommodationLabel}
                      </p>
                    </div>
                    <span className="rounded-full bg-ivory px-3.5 py-1.5 text-xs font-semibold text-forest border border-sand-border">
                      Enquire for Pricing and Availability
                    </span>
                  </div>

                  {confirmedRooms.length > 0 ? (
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {confirmedRooms.map((room) => (
                        <div
                          key={room.id}
                          className="rounded-xl border border-sand-border bg-ivory/50 p-4"
                        >
                          <p className="font-semibold text-forest">
                            {room.name}
                          </p>
                          <p className="mt-1 text-xs text-charcoal-muted">
                            {room.occupancyLabel}
                          </p>
                          <p className="mt-2 text-xs font-medium text-gold">
                            {room.pricingLabel}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 flex items-start gap-3 rounded-xl bg-ivory/75 p-4 text-sm text-charcoal-muted">
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed">
                        {branch.roomConfigurationNote}
                      </p>
                    </div>
                  )}

                  <div className="mt-5">
                    <Link
                      href="/rooms"
                      className="text-sm font-semibold text-forest hover:underline underline-offset-4"
                    >
                      View all accommodation configurations →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Branch-Specific Facilities */}
              <FacilitiesSection
                items={confirmedFacilities}
                heading={`Confirmed Facilities at ${branch.shortName}`}
                subheading="Only amenities confirmed specifically for this branch are listed here."
                compact={true}
              />

              {/* Address, Nearby Locations & Map */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                  Address &amp; Directions
                </h2>
                <div className="mt-4 rounded-2xl border border-sand-border bg-surface p-6 shadow-2xs space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-forest">
                        Branch Address
                      </p>
                      <p className="mt-1 text-sm text-charcoal-muted leading-relaxed">
                        {formattedAddress}
                      </p>
                    </div>
                  </div>

                  {siteConfig.contact.openingHours && (
                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-forest">
                          Visiting &amp; Enquiry Hours
                        </p>
                        <p className="mt-1 text-sm text-charcoal-muted">
                          {siteConfig.contact.openingHours}
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-sm font-semibold text-forest flex items-center gap-2">
                      <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>Verified Nearby Locations</span>
                    </p>
                    {branch.nearbyLocations.length > 0 ? (
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {branch.nearbyLocations.map((loc) => (
                          <li
                            key={loc.name}
                            className="flex items-center justify-between rounded-xl border border-sand-border bg-ivory/50 px-3.5 py-2 text-xs text-charcoal"
                          >
                            <span>{loc.name}</span>
                            <span className="font-semibold text-forest">
                              {loc.distance}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1.5 text-sm text-charcoal-muted">
                        Verified landmark distances will be published once the
                        exact street address is configured.
                      </p>
                    )}
                  </div>

                  {branch.mapsEmbedUrl ? (
                    <div className="overflow-hidden rounded-xl border border-sand-border">
                      <iframe
                        title={`Map location for ${branch.name}`}
                        src={branch.mapsEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-64 w-full border-0"
                      />
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-sand-border bg-ivory/50 px-4 py-6 text-center text-xs md:text-sm text-charcoal-muted">
                      Interactive Google Map embed will appear here once the
                      branch&apos;s exact coordinates or embed URL are configured.
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <TrackedDirectionsButton
                      mapsUrl={branch.mapsUrl}
                      branchId={branch.id}
                    />
                    <TrackedCallButton
                      phone={effectivePhone}
                      phoneDisplay={
                        branch.phone
                          ? branch.phone
                          : siteConfig.contact.phoneDisplay
                      }
                      branchId={branch.id}
                    />
                  </div>
                </div>
              </div>

              {/* Branch FAQs */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl mb-5">
                  Frequently Asked Questions — {branch.shortName}
                </h2>
                <Accordion items={branch.faqs} defaultOpenFirst={true} />
              </div>
            </div>

            {/* Right Enquiry Column */}
            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24 space-y-6">
                <EnquiryForm
                  defaultBranchId={branch.id}
                  defaultRoomTypeId={
                    branch.accommodationType === "flat-type"
                      ? "flat-type"
                      : "single-sharing"
                  }
                  compact={true}
                />

                <div className="rounded-2xl border border-sand-border bg-ivory/70 p-5 text-sm text-charcoal-muted">
                  <p className="font-semibold text-forest">
                    Pricing &amp; Availability Notice
                  </p>
                  <p className="mt-1.5 text-xs md:text-sm leading-relaxed">
                    Room tariffs, advance deposits, and current bed openings are
                    confirmed directly by hostel management at the time of
                    enquiry.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Branches */}
      <section className="border-t border-sand-border bg-ivory/55 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
            Explore Other Brindhavanam Hostel Branches
          </h2>
          <p className="mt-2 text-sm md:text-base text-charcoal-muted">
            Compare our other Chennai branches in Vadapalani and Ramapuram.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedBranches.map((other) => (
              <BranchCard key={other.id} branch={other} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
