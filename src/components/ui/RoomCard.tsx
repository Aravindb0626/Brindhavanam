"use client";

import Image from "next/image";
import Link from "next/link";
import { BedDouble, CheckCircle2, Users } from "lucide-react";
import { branchesData } from "@/data/branches";
import { facilitiesData } from "@/data/facilities";
import { trackConversionEvent } from "@/lib/analytics";
import type { RoomTypeConfig } from "@/types";

interface RoomCardProps {
  room: RoomTypeConfig;
}

export function RoomCard({ room }: RoomCardProps) {
  const confirmedBranchObjects = room.confirmedBranches
    .map((id) => branchesData.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const verifiedFacilities = room.verifiedFacilityIds
    .map((fid) => facilitiesData.find((f) => f.id === fid && f.confirmed))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const enquiryHref = room.defaultEnquiryBranch
    ? `/contact?branch=${room.defaultEnquiryBranch}&room=${room.id}#enquiry-form`
    : `/contact?room=${room.id}#enquiry-form`;

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-sand-border bg-surface transition-shadow duration-300 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
        <Image
          src={room.image.src}
          alt={room.image.alt}
          width={room.image.width}
          height={room.image.height}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 bg-forest/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-offwhite">
          {room.accommodationLabel}
        </span>
        {room.image.isPlaceholder && (
          <span className="absolute bottom-2.5 right-2.5 bg-charcoal/75 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-offwhite">
            Placeholder Photo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-gold">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3 w-3" aria-hidden="true" />
            {room.occupancyLabel}
          </span>
          <BedDouble className="h-3.5 w-3.5 text-forest/70" aria-hidden="true" />
        </div>

        <h3 className="mt-1.5 font-display text-xl font-normal text-charcoal">
          {room.name}
        </h3>

        <div className="editorial-rule my-3" aria-hidden="true" />

        <p className="text-xs md:text-sm text-charcoal-muted leading-relaxed">
          {room.description}
        </p>

        <div className="mt-3.5 border border-sand-border/90 bg-offwhite px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
            {room.pricingLabel}
          </p>
          <p className="mt-1 text-xs text-charcoal-muted leading-relaxed">
            {confirmedBranchObjects.length > 0
              ? `Confirmed at: ${confirmedBranchObjects.map((b) => b.shortName).join(", ")}`
              : room.availabilityNote}
          </p>
        </div>

        {verifiedFacilities.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {verifiedFacilities.map((facility) => (
              <li
                key={facility.id}
                className="inline-flex items-center gap-1 border border-sand-border bg-offwhite px-2 py-0.5 text-xs text-charcoal"
              >
                <CheckCircle2
                  className="h-3 w-3 text-forest"
                  aria-hidden="true"
                />
                <span>{facility.name}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-4">
          <Link
            href={enquiryHref}
            onClick={() =>
              trackConversionEvent("room_enquiry_click", {
                room_type: room.id,
                branch: room.defaultEnquiryBranch || "unspecified",
              })
            }
            className="inline-flex w-full items-center justify-center bg-forest px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:bg-forest-dark"
          >
            Enquire About {room.shortLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
