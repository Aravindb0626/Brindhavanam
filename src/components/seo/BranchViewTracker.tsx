"use client";

import { useEffect } from "react";
import { trackConversionEvent } from "@/lib/analytics";
import type { BranchId } from "@/types";

export function BranchViewTracker({ branchId }: { branchId: BranchId }) {
  useEffect(() => {
    trackConversionEvent("branch_detail_view", { branch: branchId });
  }, [branchId]);

  return null;
}
