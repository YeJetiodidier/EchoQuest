export type Gender = "explorer" | "adventurer" | "ranger";
export type SkinTone = "peach" | "sand" | "honey" | "bronze" | "cocoa" | "espresso";
export type Hairstyle = "short" | "curly" | "long" | "bun" | "mohawk" | "buzz";
export type HairColor = "sun" | "flame" | "chestnut" | "midnight" | "berry" | "mint";
export type Outfit = "leaf" | "sky" | "sunny" | "coral";
export type Backpack = "sprout" | "explorer" | "solar" | "none";
export type Hat = "cap" | "safari" | "beanie" | "none";
export type Boots = "trail" | "rain" | "sneaker";
export type Companion = "fox" | "owl" | "turtle" | "bunny" | "panda" | "none";

export interface CharacterConfig {
  name: string;
  gender: Gender;
  skinTone: SkinTone;
  hairstyle: Hairstyle;
  hairColor: HairColor;
  outfit: Outfit;
  backpack: Backpack;
  hat: Hat;
  boots: Boots;
  companion: Companion;
}

export const SKIN_HEX: Record<SkinTone, string> = {
  peach: "#f5cfae",
  sand: "#eab892",
  honey: "#d29a6a",
  bronze: "#b57a4d",
  cocoa: "#89573a",
  espresso: "#5c3a26",
};

export const HAIR_HEX: Record<HairColor, string> = {
  sun: "#f4c95d",
  flame: "#e07a3b",
  chestnut: "#7b4a2a",
  midnight: "#231a1a",
  berry: "#c85a9b",
  mint: "#7fd3b0",
};

export const OUTFIT_HEX: Record<Outfit, { top: string; trim: string }> = {
  leaf: { top: "#5bb46a", trim: "#2f7a3a" },
  sky: { top: "#5ab7e0", trim: "#2b6d95" },
  sunny: { top: "#f4c95d", trim: "#c48a1e" },
  coral: { top: "#f28579", trim: "#c14a3f" },
};

export const BOOTS_HEX: Record<Boots, string> = {
  trail: "#6b4a2a",
  rain: "#3f7fbf",
  sneaker: "#ffffff",
};

export const COMPANION_EMOJI: Record<Companion, string> = {
  fox: "🦊",
  owl: "🦉",
  turtle: "🐢",
  bunny: "🐰",
  panda: "🐼",
  none: "✨",
};

export const GENDERS: { id: Gender; label: string; emoji: string }[] = [
  { id: "explorer", label: "Explorer", emoji: "🧒" },
  { id: "adventurer", label: "Adventurer", emoji: "👧" },
  { id: "ranger", label: "Ranger", emoji: "👦" },
];

export const SKIN_TONES: SkinTone[] = ["peach", "sand", "honey", "bronze", "cocoa", "espresso"];
export const HAIRSTYLES: { id: Hairstyle; label: string }[] = [
  { id: "short", label: "Short" },
  { id: "curly", label: "Curly" },
  { id: "long", label: "Long" },
  { id: "bun", label: "Bun" },
  { id: "mohawk", label: "Mohawk" },
  { id: "buzz", label: "Buzz" },
];
export const HAIR_COLORS: HairColor[] = ["sun", "flame", "chestnut", "midnight", "berry", "mint"];
export const OUTFITS: { id: Outfit; label: string }[] = [
  { id: "leaf", label: "Leaf" },
  { id: "sky", label: "Sky" },
  { id: "sunny", label: "Sunny" },
  { id: "coral", label: "Coral" },
];
export const BACKPACKS: { id: Backpack; label: string; emoji: string }[] = [
  { id: "sprout", label: "Sprout", emoji: "🌱" },
  { id: "explorer", label: "Explorer", emoji: "🎒" },
  { id: "solar", label: "Solar", emoji: "🔆" },
  { id: "none", label: "None", emoji: "🚫" },
];
export const HATS: { id: Hat; label: string; emoji: string }[] = [
  { id: "cap", label: "Cap", emoji: "🧢" },
  { id: "safari", label: "Safari", emoji: "🪖" },
  { id: "beanie", label: "Beanie", emoji: "🎩" },
  { id: "none", label: "None", emoji: "🚫" },
];
export const BOOTS_LIST: { id: Boots; label: string; emoji: string }[] = [
  { id: "trail", label: "Trail", emoji: "🥾" },
  { id: "rain", label: "Rain", emoji: "👢" },
  { id: "sneaker", label: "Sneaker", emoji: "👟" },
];
export const COMPANIONS: { id: Companion; label: string }[] = [
  { id: "fox", label: "Fox" },
  { id: "owl", label: "Owl" },
  { id: "turtle", label: "Turtle" },
  { id: "bunny", label: "Bunny" },
  { id: "panda", label: "Panda" },
  { id: "none", label: "Solo" },
];

export const DEFAULT_CHARACTER: CharacterConfig = {
  name: "",
  gender: "explorer",
  skinTone: "sand",
  hairstyle: "short",
  hairColor: "chestnut",
  outfit: "leaf",
  backpack: "sprout",
  hat: "cap",
  boots: "trail",
  companion: "fox",
};

const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

export function randomCharacter(name?: string): CharacterConfig {
  return {
    name: name ?? DEFAULT_CHARACTER.name,
    gender: pick(GENDERS).id,
    skinTone: pick(SKIN_TONES),
    hairstyle: pick(HAIRSTYLES).id,
    hairColor: pick(HAIR_COLORS),
    outfit: pick(OUTFITS).id,
    backpack: pick(BACKPACKS).id,
    hat: pick(HATS).id,
    boots: pick(BOOTS_LIST).id,
    companion: pick(COMPANIONS).id,
  };
}
