"use client";

import { MessageCircle } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  buildWhatsAppEnquiryText,
  buildWhatsAppUrl,
  resolveWhatsAppNumber,
} from "@/lib/whatsapp";
import type { BranchId } from "@/types";

interface WhatsAppButtonProps {
  branchId?: BranchId;
  branchName?: string;
  roomType?: string;
  label?: string;
  variant?: "floating" | "inline";
  className?: string;
}

export function WhatsAppButton({
  branchId,
  branchName = "General Enquiry",
  roomType = "To be discussed",
  label = "WhatsApp Enquiry",
  variant = "inline",
  className,
}: WhatsAppButtonProps) {
  const whatsappDigits = resolveWhatsAppNumber(branchId);
  const prefilledText = buildWhatsAppEnquiryText({
    name: "[Your Name]",
    phone: "[Your Phone]",
    preferredBranch: branchName,
    roomType,
    movingDate: "[Expected Date]",
    message: "Please share room availability and pricing details.",
  });
  const whatsappUrl = buildWhatsAppUrl(whatsappDigits, prefilledText);

  if (variant === "floating") {
    if (!whatsappUrl) {
      return (
        <div
          className="fixed bottom-5 right-5 z-40"
          title="WhatsApp contact number pending owner configuration"
        >
          <a
            href="/contact#enquiry-form"
            aria-label="Open accommodation enquiry form (WhatsApp number pending configuration)"
            className={cn(
              "inline-flex items-center gap-2 bg-forest px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite shadow-lg ring-1 ring-white/15 transition-colors hover:bg-forest-dark",
              className
            )}
          >
            <MessageCircle
              className="h-4 w-4 text-gold-light"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Enquire Now</span>
          </a>
        </div>
      );
    }

    return (
      <div className="fixed bottom-5 right-5 z-40">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp with Brindhavanam Hostel"
          onClick={() =>
            trackConversionEvent("whatsapp_enquiry_click", {
              source: "floating_button",
              branch: branchId || "general",
            })
          }
          className={cn(
            "inline-flex items-center gap-2 bg-forest px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-offwhite shadow-lg ring-1 ring-white/15 transition-colors hover:bg-forest-dark",
            className
          )}
        >
          <MessageCircle
            className="h-4 w-4 text-gold-light"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </a>
      </div>
    );
  }

  if (!whatsappUrl) {
    return (
      <button
        type="button"
        disabled
        title="WhatsApp contact number pending owner configuration"
        className={cn(
          "inline-flex items-center justify-center gap-2 border border-sand-border bg-ivory/70 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-muted cursor-not-allowed",
          className
        )}
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>WhatsApp Pending Setup</span>
      </button>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackConversionEvent("whatsapp_enquiry_click", {
          source: "inline_button",
          branch: branchId || "general",
        })
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 bg-forest px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-offwhite transition-colors hover:bg-forest-dark",
        className
      )}
    >
      <MessageCircle className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
