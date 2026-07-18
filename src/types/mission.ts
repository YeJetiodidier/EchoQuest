import type { WorldId } from "@/types/game";
import type { CollectGameplayConfig } from "@/types/gameplay";

/**
 * Types for mission content (Sprint 4+).
 * Kept separate from types/game.ts: mission/dialogue content is static
 * design-time data, not player state.
 */

export type MissionId = string;

export interface DialogueLine {
  id: string;
  speaker: "sprout" | "ranger";
  text: string;
}

export interface MissionObjective {
  id: string;
  label: string;
}

export interface MissionBrief {
  title: string;
  summary: string;
  objectives: MissionObjective[];
}

export interface Mission {
  id: MissionId;
  worldId: WorldId;
  /** Sprout's intro dialogue shown before the mission brief. */
  introDialogue: DialogueLine[];
  brief: MissionBrief;
  /** Optional — populated once a world's gameplay module is built (Sprint 4 Module 2+). */
  gameplay?: CollectGameplayConfig;
}
