export type BranchId = "vadapalani-1" | "vadapalani-2" | "ramapuram";

export type AccommodationType = "room-type" | "flat-type";

export type RoomSharingSlug =
  | "single-sharing"
  | "2-sharing"
  | "4-sharing"
  | "6-sharing"
  | "8-sharing"
  | "flat-type";

export type FacilityIconName =
  | "Wifi"
  | "BedDouble"
  | "Droplets"
  | "Shirt"
  | "Sparkles"
  | "ShieldCheck"
  | "Camera"
  | "Car"
  | "Utensils"
  | "Zap";

export type GalleryCategory =
  | "All"
  | "Vadapalani Branch 1"
  | "Vadapalani Branch 2"
  | "Ramapuram Branch"
  | "Bedrooms"
  | "Flat interiors"
  | "Common areas";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  isPlaceholder: boolean;
}

export interface BranchAddress {
  line1: string;
  landmark: string;
  area: "Vadapalani" | "Ramapuram";
  city: "Chennai";
  state: "Tamil Nadu";
  country: "India";
  pincode: string;
  isConfigured: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface NearbyLocation {
  name: string;
  distance: string;
}

export interface Branch {
  id: BranchId;
  slug: BranchId;
  name: string;
  shortName: string;
  location: string;
  area: "Vadapalani" | "Ramapuram";
  accommodationType: AccommodationType;
  accommodationLabel: string;
  tagline: string;
  description: string;
  overviewParagraphs: string[];
  highlights: string[];
  address: BranchAddress;
  phone: string;
  whatsappNumber: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  coordinates: {
    lat: number | null;
    lng: number | null;
  };
  /**
   * Only populate roomTypes that the owner has confirmed for this specific branch.
   */
  roomTypes: RoomSharingSlug[];
  roomConfigurationNote: string;
  /**
   * Facility IDs confirmed specifically for this branch.
   */
  amenities: string[];
  /**
   * Populate only verified nearby landmarks/transit points.
   */
  nearbyLocations: NearbyLocation[];
  heroImage: ImageAsset;
  images: ImageAsset[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface RoomTypeConfig {
  id: RoomSharingSlug;
  name: string;
  shortLabel: string;
  occupancyLabel: string;
  accommodationType: AccommodationType;
  accommodationLabel: string;
  description: string;
  pricingLabel: string;
  /**
   * Branches where this exact room configuration is confirmed by the owner.
   */
  confirmedBranches: BranchId[];
  /**
   * Factual area-level note without implying unconfirmed per-branch availability.
   */
  availabilityNote: string;
  /**
   * Default branch preselected when opening an enquiry from this room card.
   */
  defaultEnquiryBranch: BranchId | "";
  image: ImageAsset;
  verifiedFacilityIds: string[];
}

export interface FacilityItem {
  id: string;
  name: string;
  description: string;
  iconName: FacilityIconName;
  /**
   * Set to true only when the hostel owner confirms this amenity is offered.
   */
  confirmed: boolean;
  /**
   * List branch IDs where this facility is confirmed.
   */
  branchIds: BranchId[];
}

export interface GalleryImage extends ImageAsset {
  id: string;
  caption: string;
  branchId: BranchId | "general";
  categories: Exclude<GalleryCategory, "All">[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  publishedDate: string;
  status: "draft" | "published";
  image: ImageAsset;
  relatedBranchSlug: BranchId;
  keywords: string[];
  sections: BlogSection[];
  seoTitle: string;
  seoDescription: string;
}

export interface BrandColors {
  primary: string;
  primaryHover: string;
  secondary: string;
  accent: string;
  text: string;
  textMuted: string;
  background: string;
  surface: string;
  border: string;
}

export interface SocialLink {
  platform: "Instagram" | "Facebook" | "YouTube";
  url: string;
  label: string;
}

export interface SiteConfig {
  hostelName: string;
  legalName: string;
  tagline: string;
  shortDescription: string;
  city: string;
  state: string;
  country: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /**
   * Official production domain (e.g. "https://brindhavanamhostel.com").
   * Leave empty until the real domain is ready.
   */
  domain: string;
  /**
   * Keep false until domain, contact details, and branch details are verified.
   */
  isProductionIndexingEnabled: boolean;
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    email: string;
    openingHours: string;
  };
  socialLinks: SocialLink[];
  brandColors: BrandColors;
  analytics: {
    gaMeasurementId: string;
    googleSiteVerification: string;
  };
  missionVisionDraft: {
    isDraft: boolean;
    mission: string;
    vision: string;
    values: { title: string; description: string }[];
  };
}
