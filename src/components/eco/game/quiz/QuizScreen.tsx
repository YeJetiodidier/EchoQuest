import { useState } from "react";
import { FOREST_QUIZ } from "@/data/quiz";
import { QuizCard } from "./QuizCard";
import { QuizProgress } from "./QuizProgress";

interface QuizScreenProps {
  onComplete: () => void;
}

export function QuizScreen({
  onComplete,
}: QuizScreenProps) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const question = FOREST_QUIZ[current];

  function handleSelect(answerId: string) {
    setSelected(answerId);

    if (answerId === question.correctAnswer) {
      setScore((s) => s + 1);
    }
  }

  function nextQuestion() {
    if (current < FOREST_QUIZ.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      onComplete();
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <QuizProgress
        current={current + 1}
        total={FOREST_QUIZ.length}
      />

      <QuizCard
        question={question}
        selectedAnswer={selected}
        onSelect={handleSelect}
      />

      {selected && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={nextQuestion}
            className="rounded-2xl bg-leaf px-6 py-3 font-display font-bold text-white shadow-pop"
          >
            {current === FOREST_QUIZ.length - 1
              ? "Finish Quiz"
              : "Next Question"}
          </button>
        </div>
      )}
    </main>
  );
}