import { Trophy, RotateCcw } from "lucide-react";

interface QuizResultProps {
  score: number;
  total: number;
  onContinue: () => void;
}

export function QuizResult({
  score,
  total,
  onContinue,
}: QuizResultProps) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-soft">

      <Trophy className="mx-auto mb-4 h-16 w-16 text-sunny" />

      <h2 className="font-display text-3xl font-bold">
        Quiz Complete!
      </h2>

      <p className="mt-4 text-lg">
        You answered
      </p>

      <p className="mt-2 font-display text-4xl font-bold text-leaf">
        {score} / {total}
      </p>

      <button
        onClick={onContinue}
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-leaf px-6 py-3 font-display font-bold text-white shadow-pop"
      >
        <RotateCcw className="h-5 w-5" />
        Continue
      </button>
    </div>
  );
}