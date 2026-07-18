import { useCallback, useEffect, useState } from "react";
import { DEFAULT_CHARACTER, type CharacterConfig } from "@/lib/character-options";

const KEY = "ecoquest.character.v1";

export function useCharacter() {
  const [character, setCharacter] = useState<CharacterConfig>(DEFAULT_CHARACTER);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setCharacter({ ...DEFAULT_CHARACTER, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const save = useCallback((c: CharacterConfig) => {
    setCharacter(c);
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch {
      /* ignore */
    }
  }, []);

  const update = useCallback(
    <K extends keyof CharacterConfig>(key: K, value: CharacterConfig[K]) => {
      setCharacter((prev) => {
        const next = { ...prev, [key]: value };
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    },
    [],
  );

  return { character, setCharacter: save, update, hydrated };
}
