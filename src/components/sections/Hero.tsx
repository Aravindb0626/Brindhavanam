import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroQuickEnquiryBar } from "@/components/sections/HeroQuickEnquiryBar";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-offwhite">
      {/* Full-bleed background photograph anchored right with soft limestone mist fade on left */}
      <div className="relative min-h-[440px] md:min-h-[500px] lg:min-h-[520px]">
        <div className="absolute inset-0">
          <Image
            src="/images/hostel/hero-lounge.webp"
            alt="Placeholder sunlit hostel interior lounge at Brindhavanam Hostel, Chennai"
            width={1344}
            height={756}
            preload={true}
            fetchPriority="high"
            sizes="100vw"
            className="h-full w-full object-cover object-center lg:object-[72%_center]"
          />
          {/* Atmospheric editorial fade matching warm limestone canvas */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(244,241,234,0.92)_0%,rgba(244,241,234,0.82)_55%,rgba(244,241,234,0.55)_100%)] md:bg-[linear-gradient(90deg,#F4F1EA_0%,#F4F1EA_32%,rgba(244,241,234,0.88)_50%,rgba(244,241,234,0.34)_72%,rgba(244,241,234,0.06)_100%)]"
          />
        </div>

        {/* Hero Typography & CTAs */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-6 md:pt-8 md:pb-24 lg:px-8 lg:pt-10">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-normal tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
              Comfortable Hostel Accommodation in Vadapalani and Ramapuram,
              Chennai
            </h1>

            <div className="editorial-rule my-4" aria-hidden="true" />

            <p className="editorial-eyebrow text-charcoal/80">
              Vadapalani · Ramapuram, Chennai
            </p>

            <p className="mt-3 max-w-lg text-sm md:text-base leading-relaxed text-charcoal-muted">
              Discover room-type and flat-type accommodation at Brindhavanam
              Hostel. Choose from three branches designed to suit different
              accommodation preferences.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <Link
                href="/branches"
                className="inline-flex items-center gap-2 bg-forest px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite transition-colors hover:bg-forest-dark"
              >
                <span>Explore Our Branches</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center border border-charcoal/25 bg-surface/80 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal backdrop-blur-xs transition-colors hover:border-forest hover:bg-surface"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle placeholder tag */}
        <span className="absolute right-4 top-4 z-10 bg-charcoal/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-offwhite">
          Placeholder Photo
        </span>
      </div>

      {/* Floating Enquiry Bar straddling Hero & Split Feature */}
      <div className="relative z-20 mx-auto -mt-14 max-w-6xl px-4 sm:px-6 lg:px-8 pb-6">
        <HeroQuickEnquiryBar />
      </div>
    </section>
  );
}
