import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import {
  JsonLd,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/components/seo/JsonLd";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/data/site";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/cormorant-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain || "https://example.com"),
  title: {
    default: `${siteConfig.hostelName} | Hostel in Vadapalani & Ramapuram, Chennai`,
    template: `%s | ${siteConfig.hostelName}`,
  },
  description:
    "Explore room-type and flat-type accommodation at Brindhavanam Hostel in Vadapalani and Ramapuram, Chennai. Enquire about sharing options and room availability.",
  robots: siteConfig.isProductionIndexingEnabled
    ? { index: true, follow: true }
    : { index: false, follow: false },
  ...(siteConfig.analytics.googleSiteVerification
    ? {
        verification: {
          google: siteConfig.analytics.googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-offwhite"
        >
          Skip to main content
        </a>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton variant="floating" />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
