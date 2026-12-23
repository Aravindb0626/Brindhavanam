import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { roomsData } from "@/data/rooms";
import { RoomCard } from "@/components/ui/RoomCard";
import { MotionFadeIn } from "@/components/ui/MotionSection";

export function RoomsSection() {
  return (
    <section id="room-types" className="py-16 md:py-24 bg-offwhite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="editorial-eyebrow text-gold">
              Room Configurations
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-normal text-charcoal sm:text-4xl lg:text-[2.75rem]">
              Room-Sharing &amp; Flat-Type Options
            </h2>
            <div className="editorial-rule my-5" aria-hidden="true" />
            <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
              Review our single to 8-sharing room types offered across
              Vadapalani, alongside flat-type accommodation at Ramapuram.
              Pricing and current vacancies are shared directly on enquiry.
            </p>
          </div>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest underline underline-offset-8 decoration-gold hover:text-forest-dark shrink-0"
          >
            <span>Filter All Room Types</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {roomsData.map((room, idx) => (
            <MotionFadeIn key={room.id} delay={idx * 0.04}>
              <RoomCard room={room} />
            </MotionFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
