class LearningService {

  getDifficulty(
    successRate:number
  ) {

    if (
      successRate < 40
    ) {

      return 1;

    }

    if (
      successRate < 70
    ) {

      return 2;

    }

    return 3;

  }

}

export default
new LearningService();