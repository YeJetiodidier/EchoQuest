import { QuizQuestion } from "@/types/quiz";
import { AnswerButton } from "../AnswerButton";

interface QuizCardProps {
  question: QuizQuestion;
  selectedAnswer: string | null;
  onSelect: (id: string) => void;
}

export function QuizCard({
  question,
  selectedAnswer,
  onSelect,
}: QuizCardProps) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-soft">

      <h2 className="mb-8 font-display text-2xl font-bold">
        {question.question}
      </h2>

      <div className="space-y-4">
        {question.answers.map((answer) => (
          <AnswerButton
            key={answer.id}
            text={answer.text}
            selected={selectedAnswer === answer.id}
            correct={answer.id === question.correctAnswer}
            disabled={selectedAnswer !== null}
            onClick={() => onSelect(answer.id)}
          />
        ))}
      </div>

      {selectedAnswer && (
        <div className="mt-6 rounded-2xl bg-leaf/10 p-4">
          <p className="font-display text-sm">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}