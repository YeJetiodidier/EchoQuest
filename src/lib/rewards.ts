import type {
  RewardCalculation,
  RewardResult,
} from "@/types/rewards";

const BASE_REWARDS = {
  easy: {
    xp: 100,
    coins: 50,
  },
  medium: {
    xp: 150,
    coins: 75,
  },
  hard: {
    xp: 200,
    coins: 100,
  },
};

export function calculateMissionRewards(
  input: RewardCalculation,
): RewardResult {

  const reward = BASE_REWARDS[input.difficulty];

  const percentage =
    input.quizScore / input.totalQuestions;

  let stars = 1;

  if (percentage >= 0.6) stars = 2;

  if (percentage >= 0.9) stars = 3;

  return {
    xp: reward.xp,
    coins: reward.coins,
    stars,
    badge:
      stars === 3
        ? "Forest Guardian"
        : undefined,
  };
}