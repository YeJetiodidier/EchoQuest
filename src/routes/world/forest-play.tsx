import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { useGameProgress } from "@/hooks/useGameProgress";
import { ForestGameplayScreen } from "@/components/eco/game/mission/ForestGameplayScreen";

export const Route = createFileRoute("/world/forest-play")({
  component: ForestPlayRoute,
});

function ForestPlayRoute() {
  const router = useRouter();
  const { worlds, hydrated } = useGameProgress();

  // Same guard pattern as /world/forest: block direct/manual navigation to
  // a locked world by returning to wherever the player came from.
  useEffect(() => {
    if (hydrated && !worlds.forest.unlocked) {
      router.history.back();
    }
  }, [hydrated, worlds.forest.unlocked, router]);

  if (!hydrated || !worlds.forest.unlocked) return null;

  return <ForestGameplayScreen />;
}
