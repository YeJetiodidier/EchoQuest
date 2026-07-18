import deepseek from "../providers/deepseek.provider";
import memoryService from "../memory/memory.service";
import emotionService from "../emotion/emotion.service";

class SproutBrain {

  async processEvent(
    event:any
  ) {

    const memory =
      memoryService
      .getPlayerMemory(
        event.playerId
      );

    if (
      event.type ===
      "MISSION_COMPLETED"
    ) {

      memory.missionsCompleted++;

      memory.friendship += 5;

    }

    if (
      event.type ===
      "MISSION_FAILED"
    ) {

      memory.missionsFailed++;

      memory.frustration += 10;

    }

    memory.lastEmotion =
      emotionService
      .detectEmotion(
        memory
      );

    memoryService
      .saveMemory(memory);

    const dialogue =
      await deepseek
      .generateDialogue({

        memory,

        event

      });

    return {

      memory,

      dialogue

    };

  }

}

export default
new SproutBrain();