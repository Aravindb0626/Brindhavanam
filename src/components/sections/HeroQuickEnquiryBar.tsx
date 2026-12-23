"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BedDouble, Building2, Calendar } from "lucide-react";
import { branchesData } from "@/data/branches";
import { roomsData } from "@/data/rooms";
import type { BranchId, RoomSharingSlug } from "@/types";

export function HeroQuickEnquiryBar() {
  const router = useRouter();
  const [branchId, setBranchId] = useState<BranchId>("vadapalani-1");
  const [roomId, setRoomId] = useState<RoomSharingSlug>("single-sharing");
  const [movingDate, setMovingDate] = useState("");

  const handleBranchChange = (nextBranch: BranchId) => {
    setBranchId(nextBranch);
    if (nextBranch === "ramapuram") {
      setRoomId("flat-type");
    } else if (roomId === "flat-type") {
      setRoomId("single-sharing");
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("branch", branchId);
    params.set("room", roomId);
    if (movingDate) {
      params.set("date", movingDate);
    }
    router.push(`/contact?${params.toString()}#enquiry-form`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Quick hostel enquiry selector"
      className="grid grid-cols-1 bg-surface shadow-[0_18px_45px_rgba(24,28,20,0.12)] border border-sand-border/80 md:grid-cols-12"
    >
      {/* Preferred Branch */}
      <div className="flex items-center justify-between gap-3 border-b border-sand-border px-5 py-4 md:col-span-4 md:border-b-0 md:border-r">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="hero-bar-branch"
            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted"
          >
            Branch
          </label>
          <select
            id="hero-bar-branch"
            value={branchId}
            onChange={(e) => handleBranchChange(e.target.value as BranchId)}
            className="mt-1 w-full bg-transparent text-sm font-medium text-charcoal focus:outline-none cursor-pointer"
          >
            {branchesData.map((b) => (
              <option key={b.id} value={b.id}>
                {b.shortName}
              </option>
            ))}
          </select>
        </div>
        <Building2
          className="h-4 w-4 shrink-0 text-charcoal-muted"
          aria-hidden="true"
        />
      </div>

      {/* Room Configuration */}
      <div className="flex items-center justify-between gap-3 border-b border-sand-border px-5 py-4 md:col-span-3 md:border-b-0 md:border-r">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="hero-bar-room"
            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted"
          >
            Room Type
          </label>
          <select
            id="hero-bar-room"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value as RoomSharingSlug)}
            className="mt-1 w-full bg-transparent text-sm font-medium text-charcoal focus:outline-none cursor-pointer"
          >
            {roomsData.map((room) => (
              <option key={room.id} value={room.id}>
                {room.shortLabel}
              </option>
            ))}
          </select>
        </div>
        <BedDouble
          className="h-4 w-4 shrink-0 text-charcoal-muted"
          aria-hidden="true"
        />
      </div>

      {/* Expected Moving Date */}
      <div className="flex items-center justify-between gap-3 border-b border-sand-border px-5 py-4 md:col-span-3 md:border-b-0">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="hero-bar-date"
            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted"
          >
            Move-in Date
          </label>
          <input
            id="hero-bar-date"
            type="date"
            value={movingDate}
            onChange={(e) => setMovingDate(e.target.value)}
            className="mt-1 w-full bg-transparent text-sm font-medium text-charcoal focus:outline-none"
          />
        </div>
        <Calendar
          className="h-4 w-4 shrink-0 text-charcoal-muted pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Submit Action */}
      <button
        type="submit"
        className="flex items-center justify-center bg-forest px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-offwhite transition-colors hover:bg-forest-dark md:col-span-2 cursor-pointer"
      >
        Enquire Now
      </button>
    </form>
  );
}
