import { createFileRoute } from "@tanstack/react-router";
import { WorldMap } from "@/components/eco/game/WorldMap";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "World Map — EcoQuest AI" },
      { name: "description", content: "Explore six magical worlds and start your first mission in the Whispering Forest." },
      { property: "og:title", content: "World Map — EcoQuest AI" },
      { property: "og:description", content: "Six worlds. One planet. Countless quests." },
    ],
  }),
  component: WorldMap,
});
