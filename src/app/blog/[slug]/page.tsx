import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, FileEdit } from "lucide-react";
import { JsonLd, buildArticleSchema } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { blogsData, getBlogBySlug, getRelatedBlogs } from "@/data/blogs";
import { getBranchBySlug } from "@/data/branches";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found | Brindhavanam Hostel",
      description: "The requested blog article could not be found.",
      path: `/blog/${slug}`,
    });
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    ogImage: post.image.src,
    type: "article",
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedBranch = getBranchBySlug(post.relatedBranchSlug);
  const relatedPosts = getRelatedBlogs(post.slug, 2);

  return (
    <>
      <JsonLd data={buildArticleSchema(post)} />

      <article className="bg-offwhite">
        {/* Article Header */}
        <header className="border-b border-sand-border bg-ivory/65 py-10 md:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: post.title, href: `/blog/${post.slug}` },
              ]}
            />

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-semibold text-gold border border-sand-border">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTime}
              </span>
              <span>{post.publishedDate}</span>
              {post.status === "draft" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-forest/10 px-3 py-1 font-semibold text-forest">
                  <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
                  Editorial Draft — Pending Review
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl lg:leading-tight">
              {post.title}
            </h1>

            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              {post.excerpt}
            </p>
          </div>
        </header>

        {/* Featured Image & Body */}
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-sand-border bg-surface p-2 shadow-sm">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ivory">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                width={post.image.width}
                height={post.image.height}
                preload={true}
                sizes="(max-width: 1024px) 100vw, 850px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-10 space-y-9">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-forest">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-charcoal-muted"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-2 pl-6 text-base text-charcoal-muted">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Branch-related CTA */}
          {relatedBranch && (
            <div className="mt-12 rounded-2xl border border-sand-border bg-ivory p-6 md:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Related Brindhavanam Branch
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-forest">
                {relatedBranch.name}
              </h3>
              <p className="mt-2 text-sm md:text-base text-charcoal-muted leading-relaxed">
                {relatedBranch.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={`/branches/${relatedBranch.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-offwhite transition-colors hover:bg-forest-dark"
                >
                  <span>Explore {relatedBranch.shortName}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  branchId={relatedBranch.id}
                  branchName={relatedBranch.name}
                  label="Enquire on WhatsApp"
                />
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-sand-border bg-ivory/55 py-14 md:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-forest">
              More Guides
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="rounded-2xl border border-sand-border bg-surface p-5 shadow-2xs transition-colors hover:border-forest/40"
                >
                  <span className="text-xs font-semibold text-gold">
                    {related.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-forest">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-muted line-clamp-2">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
