import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EcoButton } from "@/components/eco/Button";
import type { MissionBrief } from "@/types/mission";

/**
 * Displays a mission's brief (title, summary, objectives) and a "Start
 * Mission" action. Content comes entirely from `brief` (data/missions.ts).
 *
 * The Start Mission button is a placeholder for this module only — it does
 * not start gameplay, does not navigate, and has no reward/quiz logic. Wire
 * up `onStart` in a later module.
 */
export function MissionBriefCard({
  brief,
  onStart,
}: {
  brief: MissionBrief;
  onStart?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-[2rem] border-2 border-border bg-white p-5 shadow-soft"
    >
      <p className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
        Mission Brief
      </p>
      <h2 className="mt-1 font-display text-2xl font-bold text-foreground">{brief.title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{brief.summary}</p>

      <ul className="mt-4 space-y-2">
        {brief.objectives.map((objective) => (
          <li
            key={objective.id}
            className="flex items-center gap-2 font-display text-sm font-semibold text-foreground"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-leaf" />
            {objective.label}
          </li>
        ))}
      </ul>

      <EcoButton className="mt-5 w-full" onClick={onStart}>
        Start Mission
      </EcoButton>
    </motion.div>
  );
}
