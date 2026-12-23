"use client";

import { MapPin, Phone } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";
import { cn, formatPhoneTelHref } from "@/lib/utils";
import type { BranchId } from "@/types";

interface TrackedCallButtonProps {
  phone: string;
  phoneDisplay?: string;
  branchId?: BranchId;
  className?: string;
}

export function TrackedCallButton({
  phone,
  phoneDisplay,
  branchId,
  className,
}: TrackedCallButtonProps) {
  const telHref = formatPhoneTelHref(phone);

  if (!telHref) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2 border border-sand-border bg-offwhite px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal-muted",
          className
        )}
      >
        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Phone Pending Setup</span>
      </span>
    );
  }

  return (
    <a
      href={telHref}
      onClick={() =>
        trackConversionEvent("phone_call_click", {
          branch: branchId || "general",
        })
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 border border-charcoal/25 bg-offwhite px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-forest hover:text-offwhite",
        className
      )}
    >
      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{phoneDisplay || phone}</span>
    </a>
  );
}

interface TrackedDirectionsButtonProps {
  mapsUrl: string;
  branchId: BranchId;
  className?: string;
}

export function TrackedDirectionsButton({
  mapsUrl,
  branchId,
  className,
}: TrackedDirectionsButtonProps) {
  if (!mapsUrl.trim()) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center gap-2 border border-sand-border bg-offwhite px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal-muted",
          className
        )}
      >
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Google Maps Pin Pending Address</span>
      </span>
    );
  }

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackConversionEvent("google_maps_directions_click", {
          branch: branchId,
        })
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 border border-charcoal/25 bg-surface px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest transition-colors hover:bg-forest hover:text-offwhite",
        className
      )}
    >
      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Get Google Maps Directions</span>
    </a>
  );
}
