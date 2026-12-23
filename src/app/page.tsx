import type { Metadata } from "next";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { Hero } from "@/components/sections/Hero";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { RoomsSection } from "@/components/sections/RoomsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { JsonLd, buildAllBranchesSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Brindhavanam Hostel | Hostel in Vadapalani & Ramapuram, Chennai",
  description:
    "Explore room-type and flat-type accommodation at Brindhavanam Hostel in Vadapalani and Ramapuram, Chennai. Enquire about sharing options and room availability.",
  path: "/",
  keywords: [
    "Brindhavanam Hostel",
    "Hostel in Chennai",
    "Hostel in Vadapalani",
    "Hostel in Ramapuram",
    "Shared accommodation in Chennai",
    "Sharing rooms in Vadapalani",
    "Flat-type hostel in Ramapuram",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildAllBranchesSchema()} />
      <Hero />
      <AboutPreview />
      <BranchesSection />
      <RoomsSection />
      <FacilitiesSection />
      <WhyChooseSection />
      <GallerySection />
      <LocationsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
