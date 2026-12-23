import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BranchDetails } from "@/components/sections/BranchDetails";
import { JsonLd, buildBranchHostelSchema } from "@/components/seo/JsonLd";
import { branchesData, getBranchBySlug } from "@/data/branches";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return branchesData.map((branch) => ({
    slug: branch.slug,
  }));
}

interface BranchPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BranchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    return buildPageMetadata({
      title: "Branch Not Found | Brindhavanam Hostel",
      description: "The requested hostel branch page could not be found.",
      path: `/branches/${slug}`,
    });
  }

  return buildPageMetadata({
    title: branch.seoTitle,
    description: branch.seoDescription,
    path: `/branches/${branch.slug}`,
    ogImage: branch.heroImage.src,
    keywords: [
      branch.name,
      `Hostel in ${branch.area}`,
      `${branch.accommodationLabel} in ${branch.area}`,
      "Brindhavanam Hostel",
      "Hostel in Chennai",
    ],
  });
}

export default async function BranchDetailPage({ params }: BranchPageProps) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildBranchHostelSchema(branch)} />
      <BranchDetails branch={branch} />
    </>
  );
}
