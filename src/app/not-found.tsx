import Link from "next/link";
import { ArrowLeft, Building2, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-20 md:py-28 bg-offwhite">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-sand-border bg-ivory px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
          404 · Page Not Found
        </span>
        <h1 className="mt-5 font-display text-3xl font-semibold text-forest sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-base text-charcoal-muted leading-relaxed">
          The page you requested may have moved or does not exist. You can
          return to the Brindhavanam Hostel home page, browse our three Chennai
          branches, or contact us directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-offwhite transition-colors hover:bg-forest-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/branches"
            className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-surface px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory"
          >
            <Building2 className="h-4 w-4" aria-hidden="true" />
            <span>Explore Branches</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-sand-border bg-ivory px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
