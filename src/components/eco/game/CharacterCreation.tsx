import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Dices, Sparkles } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { EcoButton } from "@/components/eco/Button";
import { Character } from "./Character";
import { OptionGrid } from "./OptionGrid";
import { useCharacter } from "@/hooks/useCharacter";
import {
  BACKPACKS,
  BOOTS_LIST,
  COMPANIONS,
  GENDERS,
  HAIR_COLORS,
  HAIR_HEX,
  HAIRSTYLES,
  HATS,
  OUTFITS,
  OUTFIT_HEX,
  SKIN_HEX,
  SKIN_TONES,
  randomCharacter,
} from "@/lib/character-options";

export function CharacterCreation() {
  const navigate = useNavigate();
  const { character, update, setCharacter } = useCharacter();

  const handleContinue = () => {
    navigate({ to: "/intro" });
  };

  const handleRandomize = () => {
    setCharacter(randomCharacter(character.name || "Ranger"));
  };

  return (
    <main className="bg-hero-gradient relative min-h-dvh overflow-hidden">
      {/* Top bar */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pt-4 sm:px-6 sm:pt-6">
        <Link
          to="/"
          className="ring-focus glass-nav inline-flex h-11 items-center gap-2 rounded-2xl px-4 font-display text-sm font-semibold text-foreground/80 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <div className="glass-nav rounded-2xl px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
          Step 1 · Create your Ranger
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-32 pt-6 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-10 lg:pt-10">
        {/* LEFT — preview */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex min-h-[380px] flex-col items-center justify-end overflow-hidden rounded-[2.5rem] border-2 border-border bg-white shadow-float lg:sticky lg:top-6 lg:min-h-[560px]"
        >
          {/* Sky */}
          <div className="absolute inset-0 bg-gradient-to-b from-sky/40 via-cream to-leaf/25" />
          {/* Sun */}
          <div className="absolute right-8 top-8 h-16 w-16 rounded-full bg-sunny shadow-[0_0_60px_20px_var(--sunny)] opacity-80" />
          {/* Distant hills */}
          <svg viewBox="0 0 400 200" className="absolute bottom-24 left-0 w-full opacity-60" preserveAspectRatio="none" aria-hidden>
            <path d="M0 160 Q80 100 160 140 T320 130 T480 150 L480 200 L0 200 Z" fill="var(--leaf)" opacity="0.35" />
            <path d="M0 180 Q100 130 200 170 T400 160 L400 200 L0 200 Z" fill="var(--leaf-deep)" opacity="0.35" />
          </svg>
          {/* Trees */}
          <div className="absolute bottom-24 left-8 text-4xl opacity-80" aria-hidden>🌲</div>
          <div className="absolute bottom-28 right-16 text-3xl opacity-70" aria-hidden>🌳</div>

          {/* Character */}
          <div className="relative z-10 mb-6 flex flex-col items-center">
            <Character character={character} size={340} />
          </div>

          {/* Grass platform */}
          <div className="relative z-0 h-24 w-full">
            <div className="absolute inset-x-6 bottom-4 h-20 rounded-[3rem] bg-gradient-to-b from-leaf to-leaf-deep shadow-pop" />
            <div className="absolute inset-x-10 bottom-16 h-2 rounded-full bg-white/40" />
          </div>

          {/* Name banner */}
          <div className="absolute left-1/2 top-6 z-20 -translate-x-1/2">
            <div className="glass-nav rounded-full px-5 py-2 text-center font-display text-lg font-bold text-leaf-deep">
              {character.name?.trim() || "Your Ranger"}
            </div>
          </div>
        </motion.section>

        {/* RIGHT — customization */}
        <section className="flex flex-col gap-4">
          {/* Name */}
          <div className="rounded-3xl border-2 border-border bg-white p-4 shadow-soft">
            <label htmlFor="ranger-name" className="mb-2 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-widest text-leaf-deep">
              <Sparkles className="h-4 w-4" /> Ranger Name
            </label>
            <input
              id="ranger-name"
              type="text"
              maxLength={16}
              placeholder="Type your name…"
              value={character.name}
              onChange={(e) => update("name", e.target.value)}
              className="ring-focus w-full rounded-2xl border-2 border-border bg-cream/60 px-4 py-3 font-display text-lg font-semibold placeholder:text-foreground/40 focus:border-leaf"
            />
          </div>

          <OptionGrid
            label="Character"
            icon="🧭"
            options={GENDERS.map((g) => ({ id: g.id, label: g.label, emoji: g.emoji }))}
            value={character.gender}
            onChange={(v) => update("gender", v)}
            columns={3}
          />

          <OptionGrid
            label="Skin Tone"
            icon="🎨"
            options={SKIN_TONES.map((s) => ({ id: s, swatch: SKIN_HEX[s] }))}
            value={character.skinTone}
            onChange={(v) => update("skinTone", v)}
            columns={6}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <OptionGrid
              label="Hairstyle"
              icon="💇"
              options={HAIRSTYLES.map((h) => ({ id: h.id, label: h.label }))}
              value={character.hairstyle}
              onChange={(v) => update("hairstyle", v)}
              columns={3}
            />
            <OptionGrid
              label="Hair Color"
              icon="🌈"
              options={HAIR_COLORS.map((c) => ({ id: c, swatch: HAIR_HEX[c] }))}
              value={character.hairColor}
              onChange={(v) => update("hairColor", v)}
              columns={6}
            />
          </div>

          <OptionGrid
            label="Outfit"
            icon="👕"
            options={OUTFITS.map((o) => ({ id: o.id, label: o.label, swatch: OUTFIT_HEX[o.id].top }))}
            value={character.outfit}
            onChange={(v) => update("outfit", v)}
            columns={4}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <OptionGrid
              label="Backpack"
              icon="🎒"
              options={BACKPACKS}
              value={character.backpack}
              onChange={(v) => update("backpack", v)}
              columns={4}
            />
            <OptionGrid
              label="Hat"
              icon="🎩"
              options={HATS}
              value={character.hat}
              onChange={(v) => update("hat", v)}
              columns={4}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <OptionGrid
              label="Boots"
              icon="🥾"
              options={BOOTS_LIST}
              value={character.boots}
              onChange={(v) => update("boots", v)}
              columns={3}
            />
            <OptionGrid
              label="Companion"
              icon="🐾"
              options={COMPANIONS.map((c) => ({ id: c.id, label: c.label, emoji: c.id === "none" ? "✨" : ({ fox: "🦊", owl: "🦉", turtle: "🐢", bunny: "🐰", panda: "🐼" } as const)[c.id] }))}
              value={character.companion}
              onChange={(v) => update("companion", v)}
              columns={3}
            />
          </div>
        </section>
      </div>

      {/* Bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/50 bg-white/80 px-4 py-3 backdrop-blur-lg sm:px-6 lg:static lg:border-t-0 lg:bg-transparent lg:backdrop-blur-0">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
          <EcoButton
            variant="secondary"
            size="lg"
            icon={<Dices className="h-5 w-5" />}
            onClick={handleRandomize}
          >
            Randomize
          </EcoButton>
          <EcoButton
            size="lg"
            iconRight={<ArrowRight className="h-5 w-5" />}
            onClick={handleContinue}
          >
            Continue Adventure
          </EcoButton>
        </div>
      </div>
    </main>
  );
}
