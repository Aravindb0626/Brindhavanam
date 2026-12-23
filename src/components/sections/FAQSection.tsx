import { homeFaqsData } from "@/data/faqs";
import { Accordion } from "@/components/ui/Accordion";

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-16 md:py-24 bg-ivory/75 border-t border-sand-border"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="editorial-eyebrow text-gold">Common Questions</span>
          <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Frequently Asked Questions
          </h2>
          <div className="editorial-rule mx-auto my-5" aria-hidden="true" />
          <p className="text-sm md:text-base text-charcoal-muted">
            Answers about our Vadapalani and Ramapuram branches, room-sharing
            options, and how to enquire.
          </p>
        </div>

        <div className="mt-10">
          <Accordion items={homeFaqsData} defaultOpenFirst={true} />
        </div>
      </div>
    </section>
  );
}
