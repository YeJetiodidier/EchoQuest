interface QuizProgressProps {
  current: number;
  total: number;
}

export function QuizProgress({
  current,
  total,
}: QuizProgressProps) {
  const percent = (current / total) * 100;

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between font-display text-sm">
        <span>
          Question {current} / {total}
        </span>

        <span>{Math.round(percent)}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-leaf transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}