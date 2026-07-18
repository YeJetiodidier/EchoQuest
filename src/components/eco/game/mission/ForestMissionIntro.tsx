import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { getMissionForWorld } from "@/data/missions";
import { ForestScene } from "@/components/eco/game/mission/ForestScene";
import { SproutIntroDialogue } from "@/components/eco/game/mission/SproutIntroDialogue";
import { MissionBriefCard } from "@/components/eco/game/mission/MissionBriefCard";

type Stage = "dialogue" | "brief";

/**
 * Sprint 4 — Module 1: Mission Entry + Mission Brief for the Whispering
 * Forest. No gameplay, no rewards, no quiz — those are later modules.
 */
export function ForestMissionIntro() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("dialogue");
  const mission = getMissionForWorld("forest");

  if (!mission) return null;

  return (
    <ForestScene>
      <button
        type="button"
        onClick={() => router.history.back()}
        className="ring-focus glass-nav mb-4 inline-flex h-11 w-fit items-center gap-2 rounded-2xl px-4 font-display text-sm font-semibold text-white/90 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Map
      </button>

      <AnimatePresence mode="wait">
        {stage === "dialogue" ? (
          <motion.div
            key="dialogue"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <SproutIntroDialogue
              lines={mission.introDialogue}
              onDone={() => setStage("brief")}
            />
          </motion.div>
        ) : (
          <motion.div key="brief" transition={{ duration: 0.3 }}>
            <MissionBriefCard
              brief={mission.brief}
              onStart={() => router.navigate({ to: "/world/forest-play" })}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </ForestScene>
  );
}
