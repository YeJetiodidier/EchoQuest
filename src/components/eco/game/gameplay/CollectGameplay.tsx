import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CollectibleItem } from "@/components/eco/game/gameplay/CollectibleItem";
import { GameplayProgress } from "@/components/eco/game/gameplay/GameplayProgress";
import type { CollectGameplayConfig, GameplayResult } from "@/types/gameplay";

// Lets the last collect animation finish before advancing to completion.
const COMPLETE_DELAY_MS = 450;

/**
 * World-agnostic "collect all the items" gameplay engine. Takes its content
 * entirely from `config` (sourced from data/missions.ts) — no Forest-specific
 * logic lives here. Future worlds reuse this exact component with different
 * config data.
 */
export function CollectGameplay({
  config,
  missionId,
  onComplete,
}: {
  config: CollectGameplayConfig;
  missionId: string;
  onComplete: (result: GameplayResult) => void;
}) {
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const total = config.items.length;
  const remaining = config.items.filter((item) => !collectedIds.includes(item.id));

  function handleCollect(id: string) {
    setCollectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  useEffect(() => {
    if (total > 0 && collectedIds.length === total) {
      const timeout = setTimeout(() => {
        onComplete({
          missionId,
          collectedItemIds: collectedIds,
          completedAt: new Date().toISOString(),
        });
      }, COMPLETE_DELAY_MS);
      return () => clearTimeout(timeout);
    }
  }, [collectedIds, total, missionId, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-[2rem] border-2 border-border bg-white/95 p-5 shadow-soft backdrop-blur"
    >
      <p className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
        Mission
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{config.instructions}</p>

      <div className="mt-4">
        <GameplayProgress collected={collectedIds.length} total={total} />
      </div>

      <div className="relative mt-4 h-64 w-full overflow-hidden rounded-2xl border-2 border-border bg-leaf/10 sm:h-80">
        <AnimatePresence>
          {remaining.map((item, index) => (
            <CollectibleItem key={item.id} item={item} index={index} onCollect={handleCollect} />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
