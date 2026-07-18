import type { Mission } from "@/types/mission";
import type { WorldId } from "@/types/game";

/**
 * Static mission content only — no business logic here.
 * Mirrors the pattern of worlds.ts / badges.ts described in the project
 * architecture (src/data).
 */

const FOREST_MISSION: Mission = {
  id: "forest-mission-1",
  worldId: "forest",
  introDialogue: [
    {
      id: "forest-d1",
      speaker: "sprout",
      text: "Welcome to the Whispering Forest, Ranger! I'm Sprout — I'll be right beside you.",
    },
    {
      id: "forest-d2",
      speaker: "sprout",
      text: "The trees here have been asking for help. Something in the forest is out of balance.",
    },
    {
      id: "forest-d3",
      speaker: "sprout",
      text: "Ready to take a look at your first mission brief?",
    },
  ],
  brief: {
    title: "Plant the First Sapling",
    summary:
      "A patch of the forest floor has gone bare. Explore the grove, meet the forest keepers, and find a safe spot to plant your first sapling.",
    objectives: [
      { id: "obj-1", label: "Explore the Whispering Forest" },
      { id: "obj-2", label: "Meet the forest keepers" },
      { id: "obj-3", label: "Plant your first sapling" },
    ],
  },
  gameplay: {
    kind: "collect",
    instructions: "Tap each piece of litter to clean up the forest floor.",
    items: [
      { id: "trash-plastic-bottle", label: "Plastic bottle", icon: "🥤", x: 22, y: 70 },
      { id: "trash-banana-peel", label: "Banana peel", icon: "🍌", x: 58, y: 78 },
      { id: "trash-paper", label: "Paper", icon: "📄", x: 76, y: 48 },
      { id: "trash-glass-bottle", label: "Glass bottle", icon: "🍾", x: 38, y: 38 },
    ],
  },
};

export const MISSIONS: Record<string, Mission> = {
  [FOREST_MISSION.id]: FOREST_MISSION,
};

export function getMissionForWorld(worldId: WorldId): Mission | undefined {
  return Object.values(MISSIONS).find((mission) => mission.worldId === worldId);
}
