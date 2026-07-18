class EmotionService {

  detectEmotion(
    memory:any
  ) {

    if (
      memory.frustration > 70
    ) {

      return "frustrated";

    }

    if (
      memory.friendship > 50
    ) {

      return "happy";

    }

    return "neutral";

  }

}

export default
new EmotionService();