import type { FacilityItem } from "@/types";

/**
 * CONFIGURABLE FACILITIES DATA
 * ---------------------------------------------------------------------------
 * IMPORTANT: Only amenities with `confirmed: true` are displayed as active
 * hostel facilities on the website. Update `confirmed` and `branchIds` once
 * the hostel owner verifies each amenity per branch.
 */
export const facilitiesData: FacilityItem[] = [
  {
    id: "wifi",
    name: "Wi-Fi",
    description: "Internet connectivity across resident areas.",
    iconName: "Wifi",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "furnished-rooms",
    name: "Furnished Rooms",
    description: "Essential room furnishings provided for daily living.",
    iconName: "BedDouble",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "drinking-water",
    name: "Purified Drinking Water",
    description: "Filtered drinking water access for residents.",
    iconName: "Droplets",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "laundry",
    name: "Laundry Facilities",
    description: "Laundry support or washing area arrangements.",
    iconName: "Shirt",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "housekeeping",
    name: "Housekeeping",
    description: "Scheduled cleaning of rooms and shared spaces.",
    iconName: "Sparkles",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "security",
    name: "Security",
    description: "Entry management and resident safety measures.",
    iconName: "ShieldCheck",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "cctv",
    name: "CCTV",
    description: "Common-area camera monitoring.",
    iconName: "Camera",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "parking",
    name: "Parking",
    description: "Two-wheeler or resident parking provision.",
    iconName: "Car",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "food",
    name: "Food",
    description: "Meal plans or dining arrangements.",
    iconName: "Utensils",
    confirmed: false,
    branchIds: [],
  },
  {
    id: "power-backup",
    name: "Power Backup",
    description: "Backup power supply during outages.",
    iconName: "Zap",
    confirmed: false,
    branchIds: [],
  },
];

export function getConfirmedFacilities(): FacilityItem[] {
  return facilitiesData.filter((facility) => facility.confirmed);
}

export function getConfirmedFacilitiesForBranch(branchId: string): FacilityItem[] {
  return facilitiesData.filter(
    (facility) =>
      facility.confirmed &&
      facility.branchIds.includes(branchId as FacilityItem["branchIds"][number])
  );
}
