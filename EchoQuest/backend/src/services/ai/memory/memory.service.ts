import { PlayerMemory } from "./memory.types";

class MemoryService {

  private players =
    new Map<string, PlayerMemory>();

  getPlayerMemory(
    playerId: string
  ): PlayerMemory {

    if (
      !this.players.has(playerId)
    ) {

      this.players.set(
        playerId,
        {
          playerId,

          friendship: 0,

          favoriteWorld: "forest",

          favoriteAnimal: "fox",

          curiosity: 50,

          frustration: 0,

          readingLevel: 1,

          missionsCompleted: 0,

          missionsFailed: 0,

          lastEmotion: "neutral"
        }
      );

    }

    return this.players.get(playerId)!;

  }

  saveMemory(
    memory: PlayerMemory
  ): void {

    this.players.set(
      memory.playerId,
      memory
    );

  }

}

export default new MemoryService();