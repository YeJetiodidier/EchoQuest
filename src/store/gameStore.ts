import { createDefaultGameState, generatePlayerId } from "@/lib/progression";
import type { GameState } from "@/types/game";

const STORAGE_KEY = "ecoquest.game.v1";
const LEGACY_CHARACTER_KEY = "ecoquest.character.v1";

/** Shape of the old per-character-only storage this app used before this migration. */
interface LegacyCharacterRecord {
  name?: string;
  [key: string]: unknown;
}

function mergeWithDefaults(partial: Partial<GameState> | null | undefined): GameState {
  const defaults = createDefaultGameState();
  if (!partial) return defaults;

  return {
    player: {
      ...defaults.player,
      ...partial.player,
      character: { ...defaults.player.character, ...partial.player?.character },
      badges: partial.player?.badges ?? defaults.player.badges,
      inventory: {
        items: partial.player?.inventory?.items ?? defaults.player.inventory.items,
      },
      completedMissions: partial.player?.completedMissions ?? defaults.player.completedMissions,
    },
    worlds: { ...defaults.worlds, ...partial.worlds },
    achievements: partial.achievements ?? defaults.achievements,
    settings: { ...defaults.settings, ...partial.settings },
  };
}

function migrateFromLegacyCharacter(): GameState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LEGACY_CHARACTER_KEY);
    if (!raw) return null;

    const legacy = JSON.parse(raw) as LegacyCharacterRecord;
    const { name, ...appearance } = legacy;
    const defaults = createDefaultGameState();

    const migrated: GameState = {
      ...defaults,
      player: {
        ...defaults.player,
        id: generatePlayerId(),
        name: typeof name === "string" ? name : "",
        character: { ...defaults.player.character, ...appearance },
      },
    };

    saveGameState(migrated);
    return migrated;
  } catch {
    return null;
  }
}

export function loadGameState(): GameState {
  if (typeof window === "undefined") return createDefaultGameState();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GameState>;
      return mergeWithDefaults(parsed);
    }
  } catch {
    /* corrupt storage — fall through to migration/defaults */
  }

  const migrated = migrateFromLegacyCharacter();
  if (migrated) return migrated;

  const fresh = createDefaultGameState();
  fresh.player.id = generatePlayerId();
  return fresh;
}

export function saveGameState(state: GameState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable — progress simply won't persist this session */
  }
}

export function clearGameState(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
