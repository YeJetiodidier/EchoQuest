import { createFileRoute } from "@tanstack/react-router";
import { QuizScreen } from "@/components/eco/game/quiz/QuizScreen";

export const Route = createFileRoute("/world/forest-quiz")({
  component: ForestQuizPage,
});

function ForestQuizPage() {
  return <QuizScreen />;
}