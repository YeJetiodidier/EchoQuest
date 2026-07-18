import type { QuizQuestion } from "@/types/quiz";

export const FOREST_QUIZ: QuizQuestion[] = [
  {
    id: "forest-1",
    question: "Which item belongs in a recycling bin?",
    answers: [
      { id: "a", text: "Plastic Bottle" },
      { id: "b", text: "Banana Peel" },
      { id: "c", text: "Apple Core" },
      { id: "d", text: "Leaves" },
    ],
    correctAnswer: "a",
    explanation: "Plastic bottles can be recycled into new materials.",
  },
  {
    id: "forest-2",
    question: "Why should we protect forests?",
    answers: [
      { id: "a", text: "They produce oxygen." },
      { id: "b", text: "They create pollution." },
      { id: "c", text: "They waste water." },
      { id: "d", text: "None of the above." },
    ],
    correctAnswer: "a",
    explanation: "Forests help produce oxygen and support biodiversity.",
  },
  {
    id: "forest-3",
    question: "Which of these is biodegradable?",
    answers: [
      { id: "a", text: "Glass Bottle" },
      { id: "b", text: "Plastic Bag" },
      { id: "c", text: "Banana Peel" },
      { id: "d", text: "Metal Can" },
    ],
    correctAnswer: "c",
    explanation: "Banana peels naturally decompose.",
  },
  {
    id: "forest-4",
    question: "What should you do if you see litter?",
    answers: [
      { id: "a", text: "Ignore it" },
      { id: "b", text: "Throw more trash" },
      { id: "c", text: "Pick it up safely" },
      { id: "d", text: "Hide it" },
    ],
    correctAnswer: "c",
    explanation: "Cleaning litter keeps nature healthy.",
  },
  {
    id: "forest-5",
    question: "Trees are important because they...",
    answers: [
      { id: "a", text: "Clean the air" },
      { id: "b", text: "Create plastic" },
      { id: "c", text: "Make pollution" },
      { id: "d", text: "None of these" },
    ],
    correctAnswer: "a",
    explanation: "Trees absorb carbon dioxide and clean our air.",
  },
];