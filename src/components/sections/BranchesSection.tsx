import { branchesData } from "@/data/branches";
import { BranchCard } from "@/components/ui/BranchCard";
import { MotionFadeIn } from "@/components/ui/MotionSection";

export function BranchesSection() {
  return (
    <section
      id="branches"
      className="py-16 md:py-24 bg-ivory/75 border-y border-sand-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="editorial-eyebrow text-gold">Our Branches</span>
          <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Three Hostel Branches in Vadapalani &amp; Ramapuram
          </h2>
          <div className="editorial-rule my-5" aria-hidden="true" />
          <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
            Explore each branch individually to review accommodation type,
            configured address details, and direct enquiry options.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {branchesData.map((branch, idx) => (
            <MotionFadeIn key={branch.id} delay={idx * 0.06}>
              <BranchCard branch={branch} />
            </MotionFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
