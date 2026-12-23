import { Building2, Layers, MapPin, MessageSquare } from "lucide-react";

const factualBenefits = [
  {
    icon: Building2,
    title: "Three Dedicated Branches",
    description:
      "Choose across Vadapalani Branch 1, Vadapalani Branch 2, and our Ramapuram branch based on where you study or work.",
  },
  {
    icon: Layers,
    title: "Multiple Accommodation Configurations",
    description:
      "Room-type configurations (single, 2, 4, 6, and 8-sharing across Vadapalani) as well as flat-type accommodation in Ramapuram.",
  },
  {
    icon: MapPin,
    title: "Vadapalani & Ramapuram Locations",
    description:
      "Two distinct Chennai neighbourhoods giving residents practical access to major residential and transit corridors.",
  },
  {
    icon: MessageSquare,
    title: "Direct Enquiry Support",
    description:
      "Connect directly with hostel management through WhatsApp or phone to confirm pricing, availability, and visit timings.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-16 md:py-24 bg-offwhite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="editorial-eyebrow text-gold">
            Why Brindhavanam Hostel
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Straightforward Options Built Around Your Stay
          </h2>
          <div className="editorial-rule my-5" aria-hidden="true" />
          <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
            Clear branch choices, distinct room and flat formats, and direct
            communication with management.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {factualBenefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex h-full flex-col border border-sand-border bg-surface p-5"
              >
                <div className="flex h-9 w-9 items-center justify-center border border-sand-border bg-offwhite text-forest">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-display text-lg font-normal text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs md:text-sm text-charcoal-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
