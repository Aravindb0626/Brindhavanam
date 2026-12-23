"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { branchesData } from "@/data/branches";
import { roomsData } from "@/data/rooms";
import { RoomCard } from "@/components/ui/RoomCard";
import { cn } from "@/lib/utils";
import type { AccommodationType, BranchId, RoomSharingSlug } from "@/types";

type BranchFilter = "all" | BranchId;
type AccommodationFilter = "all" | AccommodationType;
type SharingFilter = "all" | RoomSharingSlug;

export function RoomsFilterCatalog() {
  const [branchFilter, setBranchFilter] = useState<BranchFilter>("all");
  const [accommodationFilter, setAccommodationFilter] =
    useState<AccommodationFilter>("all");
  const [sharingFilter, setSharingFilter] = useState<SharingFilter>("all");

  const filteredRooms = useMemo(() => {
    return roomsData.filter((room) => {
      if (
        accommodationFilter !== "all" &&
        room.accommodationType !== accommodationFilter
      ) {
        return false;
      }

      if (sharingFilter !== "all" && room.id !== sharingFilter) {
        return false;
      }

      if (branchFilter !== "all") {
        const branch = branchesData.find((b) => b.id === branchFilter);
        if (!branch) return true;
        // Match room accommodation type with branch accommodation type
        if (room.accommodationType !== branch.accommodationType) {
          return false;
        }
        // If branch has explicitly confirmed roomTypes, respect that exact list
        if (branch.roomTypes.length > 0) {
          return branch.roomTypes.includes(room.id);
        }
      }

      return true;
    });
  }, [branchFilter, accommodationFilter, sharingFilter]);

  const selectedBranchObj = useMemo(
    () => branchesData.find((b) => b.id === branchFilter),
    [branchFilter]
  );

  const resetFilters = () => {
    setBranchFilter("all");
    setAccommodationFilter("all");
    setSharingFilter("all");
  };

  return (
    <div>
      {/* Filters Bar */}
      <div className="rounded-2xl border border-sand-border bg-surface p-5 md:p-6 shadow-2xs">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Branch Filter */}
          <div>
            <label
              htmlFor="filter-branch"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-2"
            >
              Filter by Branch
            </label>
            <select
              id="filter-branch"
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value as BranchFilter)}
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
            >
              <option value="all">All 3 Branches</option>
              {branchesData.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.shortName} ({branch.location})
                </option>
              ))}
            </select>
          </div>

          {/* Accommodation Type Filter */}
          <div>
            <label
              htmlFor="filter-accommodation"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-2"
            >
              Accommodation Type
            </label>
            <select
              id="filter-accommodation"
              value={accommodationFilter}
              onChange={(e) =>
                setAccommodationFilter(e.target.value as AccommodationFilter)
              }
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
            >
              <option value="all">All Accommodation Types</option>
              <option value="room-type">Room-Type Hostel (Vadapalani)</option>
              <option value="flat-type">Flat-Type Hostel (Ramapuram)</option>
            </select>
          </div>

          {/* Sharing Type Filter */}
          <div>
            <label
              htmlFor="filter-sharing"
              className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-2"
            >
              Room-Sharing Type
            </label>
            <select
              id="filter-sharing"
              value={sharingFilter}
              onChange={(e) => setSharingFilter(e.target.value as SharingFilter)}
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
            >
              <option value="all">All Configurations</option>
              {roomsData.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick sharing pills */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sand-border/80 pt-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSharingFilter("all")}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                sharingFilter === "all"
                  ? "bg-forest text-offwhite"
                  : "border border-sand-border bg-offwhite text-charcoal hover:bg-ivory"
              )}
            >
              All
            </button>
            {roomsData.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => setSharingFilter(room.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  sharingFilter === room.id
                    ? "bg-forest text-offwhite"
                    : "border border-sand-border bg-offwhite text-charcoal hover:bg-ivory"
                )}
              >
                {room.shortLabel}
              </button>
            ))}
          </div>

          {(branchFilter !== "all" ||
            accommodationFilter !== "all" ||
            sharingFilter !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-forest underline underline-offset-4 hover:text-forest-light cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Accuracy notice for Vadapalani branch filtering */}
      {selectedBranchObj &&
        selectedBranchObj.accommodationType === "room-type" &&
        selectedBranchObj.roomTypes.length === 0 && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/40 bg-ivory px-5 py-4 text-sm text-charcoal">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-gold"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="font-semibold text-forest">
                {selectedBranchObj.shortName}:
              </strong>{" "}
              Room configurations below reflect options offered across our
              Vadapalani branches. Branch-specific confirmation for{" "}
              {selectedBranchObj.shortName} is verified directly when you
              enquire, rather than assuming every sharing tier is active in both
              buildings.
            </p>
          </div>
        )}

      {/* Results */}
      {filteredRooms.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-sand-border bg-surface p-10 text-center">
          <h3 className="font-display text-xl font-semibold text-forest">
            No matching room configurations for this filter combination
          </h3>
          <p className="mt-2 text-sm text-charcoal-muted">
            Note that Vadapalani branches offer room-type accommodations, while
            Ramapuram offers flat-type accommodation.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-offwhite hover:bg-forest-dark cursor-pointer"
          >
            Show All Configurations
          </button>
        </div>
      )}
    </div>
  );
}
