import type { ReactNode } from "react";
import { calculateMissionRewards } from "@/lib/rewards";
import type { RewardResult } from "@/types/rewards";
import forest from "@/assets/world-forest.jpg";

/**
 * Pure presentational background for the Whispering Forest mission screens.
 * Reuses the same rounded-panel / gradient-tint / shadow conventions already
 * established in WorldMap.tsx (world "forest" tint: from-leaf/70 to-leaf-deep/60).
 * No game logic — just layout and content projection via children.
 */
export function ForestScene({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0">
        <img src={forest} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf-deep/80 via-leaf-deep/40 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col justify-end px-4 pb-6 pt-10 sm:px-6 sm:pb-10">
        {children}
      </div>
    </div>
  );
}
