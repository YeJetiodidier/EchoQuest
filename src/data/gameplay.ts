/**
 * Generic gameplay types (Sprint 4 Module 2+). World-agnostic on purpose:
 * every world's mission gameplay is described by data conforming to these
 * shapes, not by world-specific components.
 */

export type GameplayKind = "collect";

export interface CollectibleItemDef {
  id: string;
  label: string;
  /** Emoji glyph rendered on the item — keeps this generic, no icon-asset dependency. */
  icon: string;
  x: number; // % position within the gameplay scene
  y: number; // % position within the gameplay scene
}

export interface CollectGameplayConfig {
  kind: "collect";
  instructions: string;
  items: CollectibleItemDef[];
}

export interface GameplayResult {
  missionId: string;
  collectedItemIds: string[];
  completedAt: string; // ISO date string
}
