import { createFileRoute } from "@tanstack/react-router";
import { CharacterCreation } from "@/components/eco/game/CharacterCreation";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create your Eco Ranger — EcoQuest AI" },
      { name: "description", content: "Design your Eco Ranger and prepare to save the planet with Sprout." },
      { property: "og:title", content: "Create your Eco Ranger — EcoQuest AI" },
      { property: "og:description", content: "Pick your look, gear, and animal companion. Your adventure begins here." },
    ],
  }),
  component: CharacterCreation,
});
