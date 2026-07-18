import type { CharacterConfig } from "@/lib/character-options";

/**
 * Identifiers for the six worlds shown on the World Map.
 * Kept in sync with the `WORLDS` display data in WorldMap.tsx.
 */
export type WorldId = "forest" | "coral" | "city" | "desert" | "ice" | "volcano";

/**
 * Visual appearance only — no player identity here.
 * This is the existing CharacterConfig minus `name`, so the character
 * can evolve (new outfits, unlocked cosmetics, etc.) independently of
 * who the player is.
 */
export type Character = Omit<CharacterConfig, "name">;

export interface WorldProgress {
  unlocked: boolean;
  stars: number; // 0-3
  progress: number; // 0-100
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  earnedAt: string; // ISO date string
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
}

/** Empty scaffold for now — populated once item rewards exist. */
export interface Inventory {
  items: InventoryItem[];
}

export interface CompletedMission {
  id: string;
  worldId: WorldId;
  completedAt: string; // ISO date string
  starsEarned: number;
}

/** Global achievement definitions/progress — separate from a player's earned badges. */
export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface Settings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  language: string;
}

export interface Player {
  id: string;
  name: string;
  character: Character;
  xp: number;
  level: number;
  coins: number;
  stars: number;
  badges: Badge[];
  inventory: Inventory;
  completedMissions: CompletedMission[];
}

export interface GameState {
  player: Player;
  worlds: Record<WorldId, WorldProgress>;
  achievements: Achievement[];
  settings: Settings;
}
