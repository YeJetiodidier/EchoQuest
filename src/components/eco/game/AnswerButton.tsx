import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnswerButtonProps {
  text: string;
  selected: boolean;
  correct: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function AnswerButton({
  text,
  selected,
  correct,
  disabled,
  onClick,
}: AnswerButtonProps) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "w-full rounded-2xl border-2 p-4 text-left transition-all",
        "font-display shadow-soft",
        selected
          ? correct
            ? "border-leaf bg-leaf/10"
            : "border-coral bg-coral/10"
          : "border-border bg-white hover:border-leaf"
      )}
    >
      <div className="flex items-center justify-between">
        <span>{text}</span>

        {selected && correct && (
          <CheckCircle2 className="h-5 w-5 text-leaf" />
        )}
      </div>
    </motion.button>
  );
}