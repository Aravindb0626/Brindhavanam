import type { GalleryCategory, GalleryImage } from "@/types";

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Vadapalani Branch 1",
  "Vadapalani Branch 2",
  "Ramapuram Branch",
  "Bedrooms",
  "Flat interiors",
  "Common areas",
];

/**
 * GALLERY IMAGES
 * ---------------------------------------------------------------------------
 * Replace placeholder images (`isPlaceholder: true`) with genuine owner-supplied
 * photographs inside `public/images/` once ready.
 */
export const galleryData: GalleryImage[] = [
  {
    id: "gal-hero-lounge",
    src: "/images/hostel/hero-lounge.webp",
    alt: "Placeholder sunlit reception lounge and common sitting space at Brindhavanam Hostel",
    caption: "Reception Lounge & Common Seating (Placeholder Image)",
    width: 1344,
    height: 756,
    branchId: "general",
    categories: ["Common areas"],
    isPlaceholder: true,
  },
  {
    id: "gal-vp1-exterior",
    src: "/images/vadapalani-1/exterior.webp",
    alt: "Placeholder multi-storey hostel exterior representing Vadapalani Branch 1",
    caption: "Vadapalani Branch 1 — Building Exterior (Placeholder Image)",
    width: 1152,
    height: 864,
    branchId: "vadapalani-1",
    categories: ["Vadapalani Branch 1"],
    isPlaceholder: true,
  },
  {
    id: "gal-vp1-single",
    src: "/images/vadapalani-1/single-room.webp",
    alt: "Placeholder single-occupancy bedroom with study desk and wardrobe",
    caption: "Single Occupancy Room Setup (Placeholder Image)",
    width: 1152,
    height: 864,
    branchId: "vadapalani-1",
    categories: ["Vadapalani Branch 1", "Bedrooms"],
    isPlaceholder: true,
  },
  {
    id: "gal-vp2-twin",
    src: "/images/vadapalani-2/twin-room.webp",
    alt: "Placeholder 2-sharing bedroom with two single beds and study tables",
    caption: "2-Sharing Room Layout (Placeholder Image)",
    width: 1152,
    height: 864,
    branchId: "vadapalani-2",
    categories: ["Vadapalani Branch 2", "Bedrooms"],
    isPlaceholder: true,
  },
  {
    id: "gal-vp2-four",
    src: "/images/vadapalani-2/four-sharing.webp",
    alt: "Placeholder 4-sharing hostel bedroom with individual lockers and beds",
    caption: "4-Sharing Room Layout (Placeholder Image)",
    width: 1152,
    height: 864,
    branchId: "vadapalani-2",
    categories: ["Vadapalani Branch 2", "Bedrooms"],
    isPlaceholder: true,
  },
  {
    id: "gal-rmp-exterior",
    src: "/images/ramapuram/exterior.webp",
    alt: "Placeholder apartment-style hostel exterior representing Ramapuram branch",
    caption: "Ramapuram Branch — Residential Exterior (Placeholder Image)",
    width: 1200,
    height: 800,
    branchId: "ramapuram",
    categories: ["Ramapuram Branch"],
    isPlaceholder: true,
  },
  {
    id: "gal-rmp-flat",
    src: "/images/ramapuram/flat-interior.webp",
    alt: "Placeholder furnished flat-type hostel living and dining space in Ramapuram",
    caption: "Ramapuram Flat-Type Living Space (Placeholder Image)",
    width: 1200,
    height: 800,
    branchId: "ramapuram",
    categories: ["Ramapuram Branch", "Flat interiors"],
    isPlaceholder: true,
  },
  {
    id: "gal-study-common",
    src: "/images/hostel/study-common.webp",
    alt: "Placeholder quiet common study and reading corner with wooden desks",
    caption: "Common Study & Reading Area (Placeholder Image)",
    width: 1200,
    height: 800,
    branchId: "general",
    categories: ["Common areas"],
    isPlaceholder: true,
  },
];
