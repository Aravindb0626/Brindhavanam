import type { SiteConfig } from "@/types";

/**
 * CENTRALIZED BUSINESS CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update this single file before going live.
 * Any empty string ("") indicates a pending business detail that the owner
 * needs to provide. UI components automatically handle missing values safely
 * without displaying fabricated contact information.
 */
export const siteConfig: SiteConfig = {
  hostelName: "Brindhavanam Hostel",
  legalName: "Brindhavanam Hostel",
  tagline: "Room-Type & Flat-Type Hostel Accommodation in Chennai",
  shortDescription:
    "Brindhavanam Hostel offers room-type accommodation across two branches in Vadapalani and flat-type accommodation in Ramapuram, Chennai.",
  city: "Chennai",
  state: "Tamil Nadu",
  country: "India",
  logo: {
    src: "/images/logo/brindhavanam-logo.svg",
    alt: "Brindhavanam Hostel logo",
    width: 220,
    height: 48,
  },
  /**
   * Set the official production URL here or via NEXT_PUBLIC_SITE_URL.
   * Keep empty until the live domain is finalized.
   */
  domain: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "",
  /**
   * IMPORTANT: Keep false until real domain, phone/WhatsApp, and branch
   * addresses are configured. Controls robots.txt and meta robots directives.
   */
  isProductionIndexingEnabled:
    process.env.NEXT_PUBLIC_ENABLE_INDEXING === "true" ? true : false,
  contact: {
    /**
     * Format for tel: links (e.g. "+9198XXXXXXXX"). Leave "" until verified.
     */
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
    phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY || "",
    /**
     * Digits with country code for wa.me links (e.g. "9198XXXXXXXX"). Leave "" until verified.
     */
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "",
    /**
     * Official enquiry email address. Leave "" until verified.
     */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    /**
     * Visiting / enquiry hours. Leave "" until verified.
     */
    openingHours: "",
  },
  /**
   * Add official profile URLs once verified; empty URLs are hidden automatically.
   */
  socialLinks: [
    {
      platform: "Instagram",
      url: "",
      label: "Brindhavanam Hostel on Instagram",
    },
    {
      platform: "Facebook",
      url: "",
      label: "Brindhavanam Hostel on Facebook",
    },
    {
      platform: "YouTube",
      url: "",
      label: "Brindhavanam Hostel on YouTube",
    },
  ],
  /**
   * Centralized design tokens (mirrored in src/app/globals.css).
   */
  brandColors: {
    primary: "#1B4332", // Forest green
    primaryHover: "#143225",
    secondary: "#EBE6DC", // Warm ivory / stone
    accent: "#B68D40", // Muted gold
    text: "#1B1E19", // Dark charcoal
    textMuted: "#585D55",
    background: "#F4F1EA", // Off-white limestone
    surface: "#FFFFFF",
    border: "#DCD4C6",
  },
  analytics: {
    /**
     * Optional Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX").
     */
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    /**
     * Optional Google Search Console HTML tag verification token.
     */
    googleSiteVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
  missionVisionDraft: {
    isDraft: true,
    mission:
      "Draft — To provide clean, well-maintained, and straightforward hostel accommodation in Chennai where residents can choose between shared rooms in Vadapalani or flat-style living in Ramapuram with clear direct communication.",
    vision:
      "Draft — To maintain three dependable neighbourhood branches across Vadapalani and Ramapuram that support students and working professionals seeking comfortable day-to-day living.",
    values: [
      {
        title: "Clear Accommodation Choices",
        description:
          "Offering both room-type hostels in Vadapalani and a flat-type hostel in Ramapuram so residents can choose what fits their routine.",
      },
      {
        title: "Direct Owner Communication",
        description:
          "Enquiries go directly to hostel management via WhatsApp or phone without intermediary portals.",
      },
      {
        title: "Neighbourhood Convenience",
        description:
          "Located in established residential and transit corridors of Vadapalani and Ramapuram, Chennai.",
      },
    ],
  },
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Branches", href: "/branches" },
  { label: "Rooms", href: "/rooms" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
] as const;
