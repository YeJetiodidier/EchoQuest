import { createFileRoute } from "@tanstack/react-router";
import { StoryIntro } from "@/components/eco/game/StoryIntro";

export const Route = createFileRoute("/intro")({
  head: () => ({
    meta: [
      { title: "Meet Sprout — EcoQuest AI" },
      { name: "description", content: "A cinematic introduction to your first mission with Sprout." },
      { property: "og:title", content: "Meet Sprout — EcoQuest AI" },
      { property: "og:description", content: "Your AI companion is about to change the world with you." },
    ],
  }),
  component: StoryIntro,
});
