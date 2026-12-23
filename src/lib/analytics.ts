"use client";

export type ConversionEventName =
  | "whatsapp_enquiry_click"
  | "phone_call_click"
  | "branch_detail_view"
  | "room_enquiry_click"
  | "google_maps_directions_click";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrEvent: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

/**
 * Fires non-PII conversion events to Google Analytics 4 when configured.
 * Never transmits personal form fields (name, phone, free-text message).
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}
