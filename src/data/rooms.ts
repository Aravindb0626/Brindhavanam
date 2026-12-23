import type { RoomTypeConfig } from "@/types";

/**
 * CENTRALIZED ROOM & ACCOMMODATION CONFIGURATIONS
 * ---------------------------------------------------------------------------
 * Do not imply that every Vadapalani sharing option is available at both
 * Vadapalani branches unless confirmed in `confirmedBranches`.
 */
export const roomsData: RoomTypeConfig[] = [
  {
    id: "single-sharing",
    name: "Single Sharing Room",
    shortLabel: "Single Sharing",
    occupancyLabel: "1 Resident per Room",
    accommodationType: "room-type",
    accommodationLabel: "Room-Type Hostel",
    description:
      "Private individual occupancy for residents seeking dedicated personal space for study, rest, or remote work.",
    pricingLabel: "Enquire for Pricing and Availability",
    confirmedBranches: [],
    availabilityNote:
      "Offered across Vadapalani branches — confirm Branch 1 or Branch 2 availability on enquiry.",
    defaultEnquiryBranch: "vadapalani-1",
    image: {
      src: "/images/vadapalani-1/single-room.webp",
      alt: "Placeholder single-occupancy hostel room with bed and study desk",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    verifiedFacilityIds: [],
  },
  {
    id: "2-sharing",
    name: "2-Sharing Room",
    shortLabel: "2 Sharing",
    occupancyLabel: "2 Residents per Room",
    accommodationType: "room-type",
    accommodationLabel: "Room-Type Hostel",
    description:
      "Twin-occupancy room configuration balancing shared affordability with calm, spacious everyday living.",
    pricingLabel: "Enquire for Pricing and Availability",
    confirmedBranches: [],
    availabilityNote:
      "Offered across Vadapalani branches — confirm Branch 1 or Branch 2 availability on enquiry.",
    defaultEnquiryBranch: "vadapalani-2",
    image: {
      src: "/images/vadapalani-2/twin-room.webp",
      alt: "Placeholder 2-sharing hostel room with two single beds",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    verifiedFacilityIds: [],
  },
  {
    id: "4-sharing",
    name: "4-Sharing Room",
    shortLabel: "4 Sharing",
    occupancyLabel: "4 Residents per Room",
    accommodationType: "room-type",
    accommodationLabel: "Room-Type Hostel",
    description:
      "Four-bed shared room suited for students and early-career professionals looking for a practical group setup.",
    pricingLabel: "Enquire for Pricing and Availability",
    confirmedBranches: [],
    availabilityNote:
      "Offered across Vadapalani branches — confirm Branch 1 or Branch 2 availability on enquiry.",
    defaultEnquiryBranch: "vadapalani-1",
    image: {
      src: "/images/vadapalani-2/four-sharing.webp",
      alt: "Placeholder 4-sharing hostel room with four single beds",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    verifiedFacilityIds: [],
  },
  {
    id: "6-sharing",
    name: "6-Sharing Room",
    shortLabel: "6 Sharing",
    occupancyLabel: "6 Residents per Room",
    accommodationType: "room-type",
    accommodationLabel: "Room-Type Hostel",
    description:
      "Six-bed shared accommodation option offered within the Vadapalani room-type hostel setup.",
    pricingLabel: "Enquire for Pricing and Availability",
    confirmedBranches: [],
    availabilityNote:
      "Offered across Vadapalani branches — confirm Branch 1 or Branch 2 availability on enquiry.",
    defaultEnquiryBranch: "vadapalani-2",
    image: {
      src: "/images/vadapalani-2/four-sharing.webp",
      alt: "Placeholder multi-bed shared hostel room representing 6-sharing setup",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    verifiedFacilityIds: [],
  },
  {
    id: "8-sharing",
    name: "8-Sharing Room",
    shortLabel: "8 Sharing",
    occupancyLabel: "8 Residents per Room",
    accommodationType: "room-type",
    accommodationLabel: "Room-Type Hostel",
    description:
      "Eight-bed shared hostel room configuration designed for residents prioritizing shared community living.",
    pricingLabel: "Enquire for Pricing and Availability",
    confirmedBranches: [],
    availabilityNote:
      "Offered across Vadapalani branches — confirm Branch 1 or Branch 2 availability on enquiry.",
    defaultEnquiryBranch: "vadapalani-1",
    image: {
      src: "/images/vadapalani-2/four-sharing.webp",
      alt: "Placeholder multi-bed shared hostel room representing 8-sharing setup",
      width: 1152,
      height: 864,
      isPlaceholder: true,
    },
    verifiedFacilityIds: [],
  },
  {
    id: "flat-type",
    name: "Flat-Type Accommodation",
    shortLabel: "Flat-Type",
    occupancyLabel: "Residential Flat Setup",
    accommodationType: "flat-type",
    accommodationLabel: "Flat-Type Hostel",
    description:
      "Apartment-style hostel living exclusively at our Ramapuram branch. Specific flat layouts and occupancy splits are confirmed upon enquiry.",
    pricingLabel: "Enquire for Pricing and Availability",
    confirmedBranches: ["ramapuram"],
    availabilityNote:
      "Available at Brindhavanam Hostel – Ramapuram (Flat-type hostel). Specific flat configurations confirmed on enquiry.",
    defaultEnquiryBranch: "ramapuram",
    image: {
      src: "/images/ramapuram/flat-interior.webp",
      alt: "Placeholder furnished flat-type hostel living interior in Ramapuram",
      width: 1200,
      height: 800,
      isPlaceholder: true,
    },
    verifiedFacilityIds: [],
  },
];
