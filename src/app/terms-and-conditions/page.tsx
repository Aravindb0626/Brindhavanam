import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | Brindhavanam Hostel",
  description:
    "Terms and conditions for using the Brindhavanam Hostel website, submitting accommodation enquiries, and confirming branch availability.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="py-12 md:py-16 bg-offwhite">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms-and-conditions" },
          ]}
        />

        <h1 className="mt-6 font-display text-3xl font-semibold text-forest sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-sm text-charcoal-muted">
          Applies to {siteConfig.hostelName}, Chennai, Tamil Nadu, India.
        </p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-charcoal-muted">
          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              1. Informational Purpose
            </h2>
            <p>
              This website provides general information about{" "}
              {siteConfig.hostelName}&apos;s branches in Vadapalani and
              Ramapuram, Chennai, along with accommodation categories and direct
              enquiry channels.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              2. Enquiries Do Not Constitute Reservations
            </h2>
            <p>
              Submitting the enquiry form or opening a pre-filled WhatsApp
              message does not create a confirmed room booking, bed allocation,
              or tenancy agreement. Availability, monthly rent, security
              deposit, and house rules are finalized directly with hostel
              management.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              3. Accuracy of Branch Information &amp; Placeholder Media
            </h2>
            <p>
              Room availability, amenities, and pricing vary by branch and are
              confirmed upon enquiry. Placeholder images marked on the website
              are visual representations until genuine branch photographs are
              published by management.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              4. Residency Terms
            </h2>
            <p>
              Prospective residents moving into any Brindhavanam Hostel branch
              are subject to identity verification and the physical residency
              agreement provided at admission.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
