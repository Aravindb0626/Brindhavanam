import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, FileEdit } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { branchesData } from "@/data/branches";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Brindhavanam Hostel, Chennai",
  description:
    "Learn about Brindhavanam Hostel in Chennai, offering room-type accommodation across two branches in Vadapalani and flat-type accommodation in Ramapuram.",
  path: "/about",
  keywords: [
    "About Brindhavanam Hostel",
    "Hostel in Chennai",
    "Vadapalani Hostel",
    "Ramapuram Hostel",
  ],
});

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              About Brindhavanam Hostel
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Practical Hostel &amp; Shared Living Across Vadapalani and
              Ramapuram
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Brindhavanam Hostel operates three hostel branches in Chennai,
              giving students and working residents clear choices between
              room-type accommodation in Vadapalani and flat-type accommodation
              in Ramapuram.
            </p>
          </div>
        </div>
      </section>

      {/* Accommodation Overview + Photos */}
      <section className="py-16 md:py-20 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                Accommodation Overview
              </h2>
              <p className="text-base leading-relaxed text-charcoal-muted">
                Every resident has a different routine—some prefer the structured
                setup of a room-type hostel with varied sharing capacities,
                while others feel more at home in an apartment-style flat
                layout. Brindhavanam Hostel supports both formats within Chennai.
              </p>
              <p className="text-base leading-relaxed text-charcoal-muted">
                Across our two Vadapalani branches, room-sharing options include
                single occupancy as well as 2-sharing, 4-sharing, 6-sharing, and
                8-sharing configurations. Our Ramapuram branch operates as a
                flat-type hostel.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-offwhite transition-colors hover:bg-forest-dark"
                >
                  <span>Explore Room Options</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center justify-center rounded-full border border-forest/30 bg-surface px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
                >
                  Enquire Directly
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-sand-border bg-surface p-1.5 shadow-xs">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ivory">
                  <Image
                    src="/images/hostel/hero-lounge.webp"
                    alt="Placeholder common hostel lounge area"
                    width={1344}
                    height={756}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-2.5 py-2 text-xs text-charcoal-muted">
                  Common Lounge (Placeholder Photo)
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-sand-border bg-surface p-1.5 shadow-xs">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ivory">
                  <Image
                    src="/images/ramapuram/flat-interior.webp"
                    alt="Placeholder flat-type hostel living space"
                    width={1200}
                    height={800}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-2.5 py-2 text-xs text-charcoal-muted">
                  Flat-Type Interior (Placeholder Photo)
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Three Branches Overview */}
      <section className="border-y border-sand-border bg-ivory/55 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              Overview of Our Three Branches
            </h2>
            <p className="mt-2.5 text-base text-charcoal-muted">
              Select a branch below to review its dedicated details page.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {branchesData.map((branch) => (
              <div
                key={branch.id}
                className="flex flex-col justify-between rounded-2xl border border-sand-border bg-surface p-6 shadow-2xs"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-forest border border-sand-border">
                    <Building2
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    <span>{branch.accommodationLabel}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-forest">
                    {branch.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-gold">
                    {branch.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {branch.description}
                  </p>
                </div>

                <Link
                  href={`/branches/${branch.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4"
                >
                  <span>Visit {branch.shortName} Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Draft */}
      <section className="py-16 md:py-20 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                Mission &amp; Vision
              </h2>
              <p className="mt-2 text-sm text-charcoal-muted">
                Editable draft statements awaiting final review from
                Brindhavanam Hostel management.
              </p>
            </div>
            {siteConfig.missionVisionDraft.isDraft && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory px-3.5 py-1.5 text-xs font-semibold text-forest">
                <FileEdit className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>Editable Draft Content</span>
              </span>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-sand-border bg-surface p-6 md:p-8 shadow-2xs">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Our Mission
              </span>
              <p className="mt-3 text-base leading-relaxed text-charcoal">
                {siteConfig.missionVisionDraft.mission}
              </p>
            </div>
            <div className="rounded-2xl border border-sand-border bg-surface p-6 md:p-8 shadow-2xs">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Our Vision
              </span>
              <p className="mt-3 text-base leading-relaxed text-charcoal">
                {siteConfig.missionVisionDraft.vision}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteConfig.missionVisionDraft.values.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-sand-border bg-ivory/60 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-forest">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
