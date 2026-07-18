import { useCallback, useEffect, useState } from "react";
import {
  computeLevel,
  createDefaultGameState,
  generatePlayerId,
  isWorldUnlockedForLevel,
  WORLD_ORDER,
} from "@/lib/progression";
import { loadGameState, saveGameState } from "@/store/gameStore";
import type {
  Badge,
  Character,
  CompletedMission,
  GameState,
  WorldId,
  WorldProgress,
} from "@/types/game";

/**
 * Centralized game-progress hook. Single source of truth for player identity,
 * character appearance, XP/level/coins/stars, badges, inventory, completed
 * missions, and per-world progress. Persists to localStorage on every change.
 */
export function useGameProgress() {
  const [state, setState] = useState<GameState>(createDefaultGameState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadGameState());
    setHydrated(true);
  }, []);

  const commit = useCallback((updater: (prev: GameState) => GameState) => {
    setState((prev) => {
      const next = updater(prev);
      saveGameState(next);
      return next;
    });
  }, []);

  const setPlayerName = useCallback(
    (name: string) => {
      commit((prev) => ({
        ...prev,
        player: { ...prev.player, name, id: prev.player.id || generatePlayerId() },
      }));
    },
    [commit],
  );

  const updateCharacter = useCallback(
    <K extends keyof Character>(key: K, value: Character[K]) => {
      commit((prev) => ({
        ...prev,
        player: { ...prev.player, character: { ...prev.player.character, [key]: value } },
      }));
    },
    [commit],
  );

  const setCharacter = useCallback(
    (character: Character) => {
      commit((prev) => ({ ...prev, player: { ...prev.player, character } }));
    },
    [commit],
  );

  /** Applies world-unlock rules for any world newly reachable at the given level. */
  function unlockWorldsForLevel(worlds: GameState["worlds"], level: number): GameState["worlds"] {
    let changed = false;
    const next = { ...worlds };
    for (const id of WORLD_ORDER) {
      if (isWorldUnlockedForLevel(id, level) && !next[id].unlocked) {
        next[id] = { ...next[id], unlocked: true };
        changed = true;
      }
    }
    return changed ? next : worlds;
  }

  const addXP = useCallback(
    (amount: number) => {
      commit((prev) => {
        const xp = Math.max(0, prev.player.xp + amount);
        const level = computeLevel(xp);
        const worlds = unlockWorldsForLevel(prev.worlds, level);
        return { ...prev, player: { ...prev.player, xp, level }, worlds };
      });
    },
    [commit],
  );

  const addCoins = useCallback(
    (amount: number) => {
      commit((prev) => ({
        ...prev,
        player: { ...prev.player, coins: Math.max(0, prev.player.coins + amount) },
      }));
    },
    [commit],
  );

  const addStars = useCallback(
    (amount: number) => {
      commit((prev) => ({
        ...prev,
        player: { ...prev.player, stars: Math.max(0, prev.player.stars + amount) },
      }));
    },
    [commit],
  );

  const setWorldProgress = useCallback(
    (worldId: WorldId, updates: Partial<WorldProgress>) => {
      commit((prev) => ({
        ...prev,
        worlds: { ...prev.worlds, [worldId]: { ...prev.worlds[worldId], ...updates } },
      }));
    },
    [commit],
  );

  const unlockWorld = useCallback(
    (worldId: WorldId) => {
      setWorldProgress(worldId, { unlocked: true });
    },
    [setWorldProgress],
  );

  const awardBadge = useCallback(
    (badge: Badge) => {
      commit((prev) => ({
        ...prev,
        player: { ...prev.player, badges: [...prev.player.badges, badge] },
      }));
    },
    [commit],
  );

  const completeMission = useCallback(
    (mission: CompletedMission) => {
      commit((prev) => ({
        ...prev,
        player: { ...prev.player, completedMissions: [...prev.player.completedMissions, mission] },
      }));
    },
    [commit],
  );

  const resetProgress = useCallback(() => {
    const fresh = createDefaultGameState();
    fresh.player.id = generatePlayerId();
    saveGameState(fresh);
    setState(fresh);
  }, []);

  return {
    state,
    hydrated,
    player: state.player,
    worlds: state.worlds,
    achievements: state.achievements,
    settings: state.settings,
    setPlayerName,
    updateCharacter,
    setCharacter,
    addXP,
    addCoins,
    addStars,
    setWorldProgress,
    unlockWorld,
    awardBadge,
    completeMission,
    resetProgress,
  };
}
