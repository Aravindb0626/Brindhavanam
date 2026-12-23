import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-offwhite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-forest px-6 py-14 text-center text-offwhite sm:px-12 md:py-20">
          <span className="editorial-eyebrow text-gold-light">
            Direct Accommodation Enquiry
          </span>
          <h2 className="mt-3 font-display text-3xl font-normal sm:text-4xl lg:text-5xl">
            Find Your Next Home in Chennai
          </h2>
          <div
            className="mx-auto my-6 h-px w-10 bg-gold-light/70"
            aria-hidden="true"
          />
          <p className="mx-auto max-w-2xl text-sm md:text-base leading-relaxed text-ivory/85">
            Speak directly with Brindhavanam Hostel management to check room
            availability, monthly rent, and visit timings in Vadapalani or
            Ramapuram.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-offwhite px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-ivory"
            >
              Contact Us
            </Link>
            <WhatsAppButton
              label="WhatsApp Enquiry"
              className="rounded-none border border-gold-light/60 bg-gold px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] text-white hover:bg-gold/90"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
