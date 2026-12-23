import { branchesData } from "@/data/branches";
import { siteConfig } from "@/data/site";
import type { BranchId } from "@/types";

export interface EnquiryMessageInput {
  name: string;
  phone: string;
  preferredBranch: string;
  roomType: string;
  movingDate: string;
  message?: string;
}

/**
 * Resolves the effective WhatsApp number for a branch, falling back to the
 * centralized site WhatsApp number if the branch does not override it.
 */
export function resolveWhatsAppNumber(branchId?: BranchId | string): string {
  if (branchId) {
    const branch = branchesData.find((b) => b.id === branchId);
    if (branch?.whatsappNumber.trim()) {
      return branch.whatsappNumber.replace(/\D/g, "");
    }
  }
  return siteConfig.contact.whatsappNumber.replace(/\D/g, "");
}

/**
 * Resolves the effective phone number for click-to-call links.
 */
export function resolvePhoneNumber(branchId?: BranchId | string): string {
  if (branchId) {
    const branch = branchesData.find((b) => b.id === branchId);
    if (branch?.phone.trim()) {
      return branch.phone.trim();
    }
  }
  return siteConfig.contact.phone.trim();
}

export function buildWhatsAppEnquiryText(input: EnquiryMessageInput): string {
  const lines = [
    "Hello Brindhavanam Hostel,",
    "",
    "I would like to enquire about accommodation.",
    "",
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Preferred Branch: ${input.preferredBranch.trim()}`,
    `Room Type: ${input.roomType.trim()}`,
    `Expected Moving Date: ${input.movingDate.trim()}`,
    `Message: ${input.message?.trim() || "Please share pricing and availability details."}`,
    "",
    "Thank you.",
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(
  whatsappDigits: string,
  text: string
): string | null {
  const cleaned = whatsappDigits.replace(/\D/g, "");
  if (!cleaned) return null;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(text)}`;
}
