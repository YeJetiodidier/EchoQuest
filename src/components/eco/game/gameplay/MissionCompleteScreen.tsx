import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EcoButton } from "@/components/eco/Button";

/**
 * Generic mission-complete screen. Deliberately contains no XP/coins/badge/
 * quiz content — those are wired in by later modules (Rewards, Quiz). This
 * component only confirms completion and offers a Continue action.
 */
export function MissionCompleteScreen({
  title = "Mission Complete!",
  message = "Great work, Ranger.",
  onContinue,
}: {
  title?: string;
  message?: string;
  onContinue?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-[2rem] border-2 border-border bg-white p-6 text-center shadow-soft"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf/15 text-leaf-deep"
      >
        <CheckCircle2 className="h-9 w-9" />
      </motion.div>
      <h2 className="mt-4 font-display text-2xl font-bold text-foreground">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{message}</p>

      <EcoButton className="mt-5 w-full" onClick={onContinue}>
        Continue
      </EcoButton>
    </motion.div>
  );
}
