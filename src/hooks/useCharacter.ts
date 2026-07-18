import { useCallback, useMemo } from "react";
import { useGameProgress } from "@/hooks/useGameProgress";
import type { CharacterConfig } from "@/lib/character-options";
import type { Character } from "@/types/game";

/**
 * Backward-compatible wrapper around useGameProgress().
 *
 * Every existing screen (CharacterCreation, StoryIntro, WorldMap) consumes
 * `character.name` alongside appearance fields via this hook's original
 * shape: { character, setCharacter, update, hydrated }. That public API is
 * preserved exactly here — internally, player name and character appearance
 * are now stored separately (Player.name vs Player.character), and this
 * hook simply recombines them so no consumer needs to change.
 */
export function useCharacter() {
  const {
    player,
    hydrated,
    setPlayerName,
    updateCharacter,
    setCharacter: setStoreCharacter,
  } = useGameProgress();

  const character: CharacterConfig = useMemo(
    () => ({ ...player.character, name: player.name }),
    [player.character, player.name],
  );

  const setCharacter = useCallback(
    (next: CharacterConfig) => {
      const { name, ...appearance } = next;
      setPlayerName(name);
      setStoreCharacter(appearance as Character);
    },
    [setPlayerName, setStoreCharacter],
  );

  const update = useCallback(
    <K extends keyof CharacterConfig>(key: K, value: CharacterConfig[K]) => {
      if (key === "name") {
        setPlayerName(value as string);
        return;
      }
      updateCharacter(key as keyof Character, value as Character[keyof Character]);
    },
    [setPlayerName, updateCharacter],
  );

  return { character, setCharacter, update, hydrated };
}
