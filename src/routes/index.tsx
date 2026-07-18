import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/eco/Navbar";
import { Hero } from "@/components/eco/Hero";
import { TrustSection } from "@/components/eco/TrustSection";
import { WorldsSection } from "@/components/eco/WorldsSection";
import { SproutSection } from "@/components/eco/SproutSection";
import { FinalCTA } from "@/components/eco/FinalCTA";
import { Footer } from "@/components/eco/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoQuest AI — A magical eco-adventure for kids 6–10" },
      {
        name: "description",
        content:
          "EcoQuest AI is a premium educational web game where kids explore six magical worlds and learn to protect the planet with Sprout, their AI companion.",
      },
      { property: "og:title", content: "EcoQuest AI — A magical eco-adventure for kids" },
      {
        property: "og:description",
        content:
          "Six magical worlds. One AI companion named Sprout. A generation of Earth heroes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-dvh overflow-x-clip bg-background text-foreground">
      <Navbar />
      <Hero />
      <TrustSection />
      <WorldsSection />
      <SproutSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
