import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, FileEdit } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { blogsData } from "@/data/blogs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Hostel Guides & Blog | Brindhavanam Hostel, Chennai",
  description:
    "Read editorial guides on choosing a hostel in Chennai, comparing room-type vs flat-type accommodation, and moving into Vadapalani or Ramapuram.",
  path: "/blog",
});

export default function BlogListingPage() {
  return (
    <>
      <section className="border-b border-sand-border bg-ivory/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Chennai Accommodation Guides
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl">
              Brindhavanam Hostel Blog &amp; Moving Guides
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-charcoal-muted">
              Helpful checklists and comparison guides for students and working
              residents considering Vadapalani or Ramapuram, Chennai. Articles
              remain marked as editorial drafts until reviewed and approved by
              management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-offwhite">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {blogsData.map((post) => (
              <article
                key={post.slug}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-border bg-surface shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {post.status === "draft" && (
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-charcoal/85 px-3 py-1 text-[11px] font-semibold text-offwhite">
                      <FileEdit className="h-3 w-3 text-gold-light" aria-hidden="true" />
                      <span>Draft</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-muted">
                    <span className="inline-flex items-center gap-1 font-semibold text-gold">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-normal text-forest leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-forest-light transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-xs md:text-sm leading-relaxed text-charcoal-muted">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-sand-border/70 text-xs text-charcoal-muted">
                    <span>{post.publishedDate}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-forest hover:underline underline-offset-4"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
