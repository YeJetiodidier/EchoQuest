import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import type { DialogueLine } from "@/types/mission";
import sproutImg from "@/assets/sprout-portrait.png";

/**
 * Sprout's intro dialogue, styled after the existing "Sprout tip" bubble in
 * WorldMap.tsx (rounded-2xl rounded-bl-sm, shadow-pop, bordered portrait).
 * Steps through `lines` one at a time; calls onDone once the player has
 * advanced past the final line. No mission/gameplay logic lives here —
 * content comes entirely from props (sourced from data/missions.ts).
 */
export function SproutIntroDialogue({
  lines,
  onDone,
}: {
  lines: DialogueLine[];
  onDone?: () => void;
}) {
  const [index, setIndex] = useState(0);
  const line = lines[index];
  const isLast = index === lines.length - 1;

  if (!line) return null;

  function handleAdvance() {
    if (isLast) {
      onDone?.();
      return;
    }
    setIndex((i) => i + 1);
  }

  return (
    <motion.button
      type="button"
      onClick={handleAdvance}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="ring-focus flex w-full items-end gap-3 text-left"
      aria-label="Continue"
    >
      <motion.img
        src={sproutImg}
        alt=""
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="h-16 w-16 shrink-0 rounded-full border-4 border-white shadow-pop sm:h-20 sm:w-20"
      />
      <div className="rounded-2xl rounded-bl-sm border-2 border-border bg-white p-4 shadow-pop">
        <p className="mb-1 flex items-center gap-1 font-display text-[10px] font-bold uppercase tracking-widest text-leaf-deep">
          <Sparkles className="h-3 w-3" /> Sprout
        </p>
        <p className="font-display text-sm font-semibold text-foreground">{line.text}</p>
        <p className="mt-2 text-xs font-semibold text-muted-foreground">
          {isLast ? "Tap to continue →" : `Tap to continue (${index + 1}/${lines.length})`}
        </p>
      </div>
    </motion.button>
  );
}
