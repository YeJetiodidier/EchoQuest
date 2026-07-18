export interface QuizAnswer {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  answers: QuizAnswer[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
}