import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { useGameProgress } from "@/hooks/useGameProgress";
import { ForestMissionIntro } from "@/components/eco/game/mission/ForestMissionIntro";

export const Route = createFileRoute("/world/forest")({
  component: ForestRoute,
});

function ForestRoute() {
  const router = useRouter();
  const { worlds, hydrated } = useGameProgress();

  // Guard against direct/manual navigation to a locked world. We navigate
  // back in history rather than to a hardcoded path, since the exact World
  // Map route isn't referenced elsewhere in this module.
  useEffect(() => {
    if (hydrated && !worlds.forest.unlocked) {
      router.history.back();
    }
  }, [hydrated, worlds.forest.unlocked, router]);

  if (!hydrated || !worlds.forest.unlocked) return null;

  return <ForestMissionIntro />;
}
