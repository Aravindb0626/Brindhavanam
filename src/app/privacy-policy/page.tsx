import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Brindhavanam Hostel",
  description:
    "Privacy policy explaining how the Brindhavanam Hostel informational website handles enquiries, WhatsApp redirects, and optional analytics.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-12 md:py-16 bg-offwhite">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />

        <h1 className="mt-6 font-display text-3xl font-semibold text-forest sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-charcoal-muted">
          Applies to {siteConfig.hostelName}, Chennai, Tamil Nadu, India.
        </p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-charcoal-muted">
          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              1. No Server-Side Collection of Enquiry Forms
            </h2>
            <p>
              This website operates purely as a frontend informational site.
              When you fill out the accommodation enquiry form (name, mobile
              number, preferred branch, room type, expected moving date, and
              optional message), the details are formatted locally in your
              browser to compose a WhatsApp message. We do not store, log, or
              transmit your personal form entries to any backend server or
              database.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              2. WhatsApp &amp; Phone Enquiries
            </h2>
            <p>
              Choosing to open WhatsApp or place a phone call initiates direct
              communication between you and {siteConfig.hostelName} management.
              Messages sent via WhatsApp are governed by WhatsApp&apos;s own
              privacy policy and terms of service.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              3. Optional Website Analytics
            </h2>
            <p>
              If Google Analytics 4 is enabled by the site owner, only
              aggregated interaction events (such as button clicks for branches,
              room types, or map directions) are recorded without transmitting
              personal form inputs such as your name, mobile number, or message
              text.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-forest">
              4. Policy Updates
            </h2>
            <p>
              {siteConfig.hostelName} may revise this Privacy Policy as contact
              channels or operational practices are updated prior to or after
              launch.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
