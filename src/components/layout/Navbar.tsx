"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { branchesData } from "@/data/branches";
import { navigationLinks, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sand-border/70 bg-offwhite/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 focus-visible:rounded-sm"
          aria-label={`${siteConfig.hostelName} — Home`}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            preload={true}
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Desktop navigation — wide-tracked editorial uppercase */}
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {navigationLinks.map((item) => {
            if (item.href === "/branches") {
              const active = isActivePath("/branches");
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setBranchesOpen(true)}
                  onMouseLeave={() => setBranchesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={branchesOpen}
                    aria-haspopup="true"
                    onClick={() => setBranchesOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setBranchesOpen(false);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer",
                      active
                        ? "text-forest underline underline-offset-8 decoration-gold"
                        : "text-charcoal/85 hover:text-forest"
                    )}
                  >
                    <span>Our Branches</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        branchesOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {branchesOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72">
                      <div className="border border-sand-border bg-surface p-2 shadow-xl">
                        <Link
                          href="/branches"
                          onClick={() => setBranchesOpen(false)}
                          className="block px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold hover:bg-offwhite"
                        >
                          All 3 Branches Overview
                        </Link>
                        <div className="my-1 border-t border-sand-border/70" />
                        {branchesData.map((branch) => (
                          <Link
                            key={branch.id}
                            href={`/branches/${branch.slug}`}
                            onClick={() => setBranchesOpen(false)}
                            className="block px-3.5 py-2.5 transition-colors hover:bg-offwhite"
                          >
                            <span className="block font-display text-base font-medium text-forest">
                              {branch.shortName}
                            </span>
                            <span className="block text-[11px] text-charcoal-muted">
                              {branch.location} · {branch.accommodationLabel}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active = isActivePath(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap",
                  active
                    ? "text-forest underline underline-offset-8 decoration-gold"
                    : "text-charcoal/85 hover:text-forest"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact#enquiry-form"
            className="hidden sm:inline-flex items-center justify-center bg-forest px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite transition-colors hover:bg-forest-dark whitespace-nowrap"
          >
            Enquire Now
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-sand-border bg-surface text-forest xl:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-sand-border bg-offwhite px-4 py-5 xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navigationLinks.map((item) => {
              if (item.href === "/branches") {
                return (
                  <div
                    key={item.href}
                    className="my-1 border border-sand-border bg-surface p-3"
                  >
                    <Link
                      href="/branches"
                      onClick={() => setMobileOpen(false)}
                      className="block px-2 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-forest"
                    >
                      Our Branches
                    </Link>
                    <div className="mt-2 flex flex-col gap-1 border-l border-gold/60 pl-3">
                      {branchesData.map((branch) => (
                        <Link
                          key={branch.id}
                          href={`/branches/${branch.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="px-2 py-1.5 text-sm text-charcoal hover:bg-ivory hover:text-forest"
                        >
                          {branch.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const active = isActivePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors",
                    active
                      ? "bg-ivory text-forest font-semibold"
                      : "text-charcoal hover:bg-ivory/70"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact#enquiry-form"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-offwhite"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
