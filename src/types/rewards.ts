export interface RewardResult {
  xp: number;
  coins: number;
  stars: number;
  badge?: string;
}

export interface RewardCalculation {
  quizScore: number;
  totalQuestions: number;
  difficulty: "easy" | "medium" | "hard";
}

export interface MissionReward {
  easy: RewardResult;
  medium: RewardResult;
  hard: RewardResult;
}