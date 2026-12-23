import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import type { Branch } from "@/types";

interface BranchCardProps {
  branch: Branch;
}

export function BranchCard({ branch }: BranchCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-sand-border bg-surface transition-shadow duration-300 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
        <Image
          src={branch.heroImage.src}
          alt={branch.heroImage.alt}
          width={branch.heroImage.width}
          height={branch.heroImage.height}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 bg-forest/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-offwhite">
          {branch.accommodationLabel}
        </div>
        {branch.heroImage.isPlaceholder && (
          <span className="absolute bottom-2.5 right-2.5 bg-charcoal/75 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-offwhite">
            Placeholder Photo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          <span>{branch.location}</span>
        </div>

        <h3 className="mt-1.5 font-display text-xl font-normal text-charcoal leading-snug">
          <Link
            href={`/branches/${branch.slug}`}
            className="hover:text-forest transition-colors"
          >
            {branch.name}
          </Link>
        </h3>

        <div className="editorial-rule my-3" aria-hidden="true" />

        <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed">
          {branch.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/branches/${branch.slug}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 border border-charcoal/25 bg-offwhite px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-offwhite"
            >
              <span>View Details</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            <Link
              href={`/contact?branch=${branch.slug}#enquiry-form`}
              className="inline-flex items-center justify-center bg-forest px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-offwhite transition-colors hover:bg-forest-dark"
            >
              Enquire Now
            </Link>
          </div>

          <div className="mt-2">
            <WhatsAppButton
              branchId={branch.id}
              branchName={branch.name}
              label="Quick WhatsApp"
              className="w-full rounded-none py-2 text-[10px] uppercase tracking-[0.15em]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
