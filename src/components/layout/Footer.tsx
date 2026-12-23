import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { branchesData } from "@/data/branches";
import { legalLinks, navigationLinks, siteConfig } from "@/data/site";
import { formatPhoneTelHref } from "@/lib/utils";

export function Footer() {
  const configuredSocials = siteConfig.socialLinks.filter((s) =>
    Boolean(s.url.trim())
  );
  const phoneHref = formatPhoneTelHref(siteConfig.contact.phone);

  return (
    <footer className="border-t border-sand-border bg-forest text-offwhite">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand intro */}
          <div>
            <Link href="/" className="inline-block bg-offwhite px-3 py-2">
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ivory/85">
              {siteConfig.shortDescription}
            </p>
            {configuredSocials.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {configuredSocials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-xs font-medium text-ivory transition-colors hover:bg-ivory hover:text-forest"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-xs text-ivory/65">
                Social media links will be published once verified.
              </p>
            )}
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-display text-base font-semibold text-gold-light">
              Quick Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/85 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h2 className="font-display text-base font-semibold text-gold-light">
              Our Branches in Chennai
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {branchesData.map((branch) => (
                <li key={branch.id}>
                  <Link
                    href={`/branches/${branch.slug}`}
                    className="group block text-ivory/90 transition-colors hover:text-white"
                  >
                    <span className="block font-medium group-hover:underline underline-offset-4">
                      {branch.shortName}
                    </span>
                    <span className="block text-xs text-ivory/70">
                      {branch.location} · {branch.accommodationLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h2 className="font-display text-base font-semibold text-gold-light">
              Contact &amp; Enquiries
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                  aria-hidden="true"
                />
                <span>Vadapalani &amp; Ramapuram, Chennai, Tamil Nadu</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                  aria-hidden="true"
                />
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {siteConfig.contact.phoneDisplay || siteConfig.contact.phone}
                  </a>
                ) : (
                  <span className="text-ivory/70">
                    Phone number pending configuration
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                  aria-hidden="true"
                />
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="text-ivory/70">
                    Email pending configuration
                  </span>
                )}
              </li>
              {siteConfig.contact.openingHours && (
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.openingHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-7 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.hostelName}, Chennai. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white hover:underline underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
