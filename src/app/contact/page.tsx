import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import {
  TrackedCallButton,
  TrackedDirectionsButton,
} from "@/components/ui/TrackedActions";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { branchesData } from "@/data/branches";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Hostel Enquiry | Brindhavanam Hostel, Chennai",
  description:
    "Send a direct WhatsApp enquiry or find branch contact details for Brindhavanam Hostel in Vadapalani and Ramapuram, Chennai.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Direct Enquiries
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Contact Brindhavanam Hostel
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Enquire directly about single to 8-sharing rooms in Vadapalani or
              flat-type accommodation in Ramapuram, Chennai.
            </p>
          </div>
        </div>
      </section>

      <section id="enquiry-form" className="py-14 md:py-20 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>

            {/* Direct Contact & Branch Cards */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-sand-border bg-surface p-6 shadow-xs space-y-4">
                <h2 className="font-display text-2xl font-semibold text-forest">
                  Direct Contact Details
                </h2>

                <div className="space-y-3 text-sm text-charcoal-muted">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="font-medium text-charcoal">
                        Phone Enquiry
                      </p>
                      <TrackedCallButton
                        phone={siteConfig.contact.phone}
                        phoneDisplay={siteConfig.contact.phoneDisplay}
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-sand-border/70">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-charcoal">Email</p>
                      {siteConfig.contact.email ? (
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="text-forest hover:underline"
                        >
                          {siteConfig.contact.email}
                        </a>
                      ) : (
                        <p className="text-xs text-charcoal-muted">
                          Email address pending owner configuration
                        </p>
                      )}
                    </div>
                  </div>

                  {siteConfig.contact.openingHours && (
                    <div className="flex items-start gap-3 pt-2 border-t border-sand-border/70">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-charcoal">
                          Visiting Hours
                        </p>
                        <p>{siteConfig.contact.openingHours}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-sand-border bg-ivory/60 p-6 space-y-4">
                <h2 className="font-display text-xl font-semibold text-forest">
                  All Three Branches
                </h2>
                <div className="space-y-4">
                  {branchesData.map((branch) => (
                    <div
                      key={branch.id}
                      className="rounded-xl border border-sand-border bg-surface p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/branches/${branch.slug}`}
                            className="font-semibold text-forest hover:underline"
                          >
                            {branch.shortName}
                          </Link>
                          <p className="text-xs text-charcoal-muted mt-0.5 flex items-center gap-1">
                            <MapPin
                              className="h-3.5 w-3.5 text-gold"
                              aria-hidden="true"
                            />
                            <span>
                              {branch.address.isConfigured
                                ? `${branch.address.line1}, ${branch.location}`
                                : `${branch.location} (Address pending setup)`}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <WhatsAppButton
                          branchId={branch.id}
                          branchName={branch.name}
                          label="WhatsApp"
                          className="px-3.5 py-1.5 text-xs"
                        />
                        <TrackedDirectionsButton
                          mapsUrl={branch.mapsUrl}
                          branchId={branch.id}
                          className="px-3.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
