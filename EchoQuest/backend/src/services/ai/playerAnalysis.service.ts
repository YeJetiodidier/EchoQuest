import { deepseek } from "./deepseek.service";

export const analyzePlayer = async (
  data: any
) => {

  return {
    difficulty: 2,
    weaknesses: ["Pollution"],
    recommendation: "Practice recycling."
  };

};