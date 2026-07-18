import { AnimatePresence, motion } from "framer-motion";
import {QuizScreen} from "@/components/eco/game/quiz/QuizScreen";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { getMissionForWorld } from "@/data/missions";
import { ForestScene } from "@/components/eco/game/mission/ForestScene";
import { CollectGameplay } from "@/components/eco/game/gameplay/CollectGameplay";
import { MissionCompleteScreen } from "@/components/eco/game/gameplay/MissionCompleteScreen";
import type { GameplayResult } from "@/types/gameplay";

type Stage = "gameplay" | "quiz" | "complete";

/**
 * Sprint 4 — Module 2: Forest Cleanup gameplay.
 *
 * This file is the *only* Forest-specific piece of the gameplay module —
 * it wires Forest's mission data into the generic, reusable gameplay engine
 * (components/eco/game/gameplay/*). A future Coral/City/etc. world reuses
 * the same gameplay engine via its own equivalent of this composition file.
 *
 * No XP, coins, badges, or quiz logic here — GameplayResult is captured for
 * later modules to consume but isn't yet passed anywhere.
 */
export function ForestGameplayScreen() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("gameplay");
  const [, setResult] = useState<GameplayResult | null>(null);
  const mission = getMissionForWorld("forest");

  if (!mission || !mission.gameplay) return null;

  function handleComplete(gameplayResult: GameplayResult) {
    setResult(gameplayResult);
    setStage("quiz");
  }

  return (
    <ForestScene>
      <button
        type="button"
        onClick={() => router.history.back()}
        className="ring-focus glass-nav mb-4 inline-flex h-11 w-fit items-center gap-2 rounded-2xl px-4 font-display text-sm font-semibold text-white/90 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
<AnimatePresence mode="wait">

    {stage === "gameplay" && (

        <motion.div
            key="gameplay"
            exit={{ opacity: 0, y: -10 }}
        >
            <CollectGameplay
                config={mission.gameplay}
                missionId={mission.id}
                onComplete={handleComplete}
            />
        </motion.div>

    )}

    {stage === "quiz" && (

        <motion.div
            key="quiz"
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
        >
            <QuizScreen
                onComplete={() => setStage("complete")}
            />
        </motion.div>

    )}

    {stage === "complete" && (

        <motion.div
            key="complete"
        >
            <MissionCompleteScreen
                title="Forest Cleanup Complete!"
                message="The Whispering Forest is a little cleaner today, Ranger."
                onContinue={() => router.history.back()}
            />
        </motion.div>

    )}

</AnimatePresence>
    </ForestScene>
  );
}
