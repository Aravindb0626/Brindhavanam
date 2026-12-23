import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 bg-offwhite">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden border border-sand-border bg-ivory lg:grid-cols-12">
          {/* Left 50% Edge-to-Edge Photograph */}
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-6 bg-ivory-dark">
            <Image
              src="/images/vadapalani-1/single-room.webp"
              alt="Placeholder sunlit hostel bedroom interior at Brindhavanam Hostel"
              width={1152}
              height={864}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 bg-charcoal/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-offwhite">
              Placeholder Photo
            </span>
          </div>

          {/* Right 50% Editorial Limestone Panel */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
            <span className="editorial-eyebrow text-charcoal-muted">
              Chennai Accommodation
            </span>

            <h2 className="mt-3 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
              Two Formats Across Three Branches
            </h2>

            <div className="editorial-rule my-5" aria-hidden="true" />

            <p className="text-sm md:text-base leading-relaxed text-charcoal-muted">
              Brindhavanam Hostel operates two room-type hostel branches in
              Vadapalani—offering single occupancy as well as 2-sharing,
              4-sharing, 6-sharing, and 8-sharing configurations across the
              area—alongside a dedicated flat-type hostel branch in Ramapuram.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite transition-colors hover:bg-forest-dark"
              >
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/rooms"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest underline underline-offset-8 decoration-gold hover:text-forest-dark"
              >
                Compare Room Types
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
