import { DEFAULT_CHARACTER } from "@/lib/character-options";
import type { Character, GameState, Player, Settings, WorldId, WorldProgress } from "@/types/game";

export const WORLD_ORDER: WorldId[] = ["forest", "coral", "city", "desert", "ice", "volcano"];

/** Player level required before a world auto-unlocks. */
export const WORLD_UNLOCK_LEVEL: Record<WorldId, number> = {
  forest: 1,
  coral: 3,
  city: 5,
  desert: 7,
  ice: 9,
  volcano: 11,
};

/**
 * XP required to *reach* a given level (cumulative).
 * Level 1 = 0 XP. Roughly quadratic so later levels take meaningfully longer.
 */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return 50 * (level - 1) ** 2;
}

/** Derives the player's level from total XP using the curve above. */
export function computeLevel(xp: number): number {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) {
    level += 1;
  }
  return level;
}

/** XP earned within the current level, and XP needed to reach the next one. */
export function xpToNextLevel(xp: number): { current: number; needed: number } {
  const level = computeLevel(xp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  return { current: xp - currentLevelXp, needed: nextLevelXp - currentLevelXp };
}

export function isWorldUnlockedForLevel(worldId: WorldId, level: number): boolean {
  return level >= WORLD_UNLOCK_LEVEL[worldId];
}

export function generatePlayerId(): string {
  return `player_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function defaultWorldProgress(): Record<WorldId, WorldProgress> {
  return WORLD_ORDER.reduce(
    (acc, id) => {
      acc[id] = { unlocked: isWorldUnlockedForLevel(id, 1), stars: 0, progress: 0 };
      return acc;
    },
    {} as Record<WorldId, WorldProgress>,
  );
}

function defaultCharacterAppearance(): Character {
  // DEFAULT_CHARACTER carries a `name` field for legacy CharacterConfig consumers;
  // the new Character type intentionally omits it.
  const { name: _name, ...appearance } = DEFAULT_CHARACTER;
  return appearance;
}

export const DEFAULT_SETTINGS: Settings = {
  soundEnabled: true,
  musicEnabled: true,
  language: "EN",
};

export function createDefaultPlayer(): Player {
  return {
    id: "",
    name: "",
    character: defaultCharacterAppearance(),
    xp: 0,
    level: 1,
    coins: 50,
    stars: 0,
    badges: [],
    inventory: { items: [] },
    completedMissions: [],
  };
}

export function createDefaultGameState(): GameState {
  return {
    player: createDefaultPlayer(),
    worlds: defaultWorldProgress(),
    achievements: [],
    settings: { ...DEFAULT_SETTINGS },
  };
}
