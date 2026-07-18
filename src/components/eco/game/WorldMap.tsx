import { motion } from "framer-motion";
import { ArrowLeft, Coins, Lock, Sparkles, Star, Trophy, Zap } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { useCharacter } from "@/hooks/useCharacter";
import { useGameProgress } from "@/hooks/useGameProgress";
import type { WorldId, WorldProgress } from "@/types/game";
import forest from "@/assets/world-forest.jpg";
import coral from "@/assets/world-coral.jpg";
import city from "@/assets/world-city.jpg";
import desert from "@/assets/world-desert.jpg";
import ice from "@/assets/world-ice.jpg";
import volcano from "@/assets/world-volcano.jpg";
import sproutImg from "@/assets/sprout-portrait.png";

interface WorldNode extends WorldProgress {
  id: WorldId;
  name: string;
  emoji: string;
  image: string;
  x: number; // %
  y: number; // %
  tint: string;
  tip: string;
}

// Static display metadata only — actual unlocked/stars/progress values now
// come from useGameProgress() and are merged in below.
const WORLD_META: Omit<WorldNode, "unlocked" | "stars" | "progress">[] = [
  {
    id: "forest",
    name: "Whispering Forest",
    emoji: "🌳",
    image: forest,
    x: 18,
    y: 68,
    tint: "from-leaf/70 to-leaf-deep/60",
    tip: "Start here! Plant your first sapling and meet the forest keepers.",
  },
  {
    id: "coral",
    name: "Coral Island",
    emoji: "🐠",
    image: coral,
    x: 42,
    y: 78,
    tint: "from-sky/70 to-berry/50",
    tip: "Reach Level 3 to unlock the reef.",
  },
  {
    id: "city",
    name: "Green City",
    emoji: "🏙️",
    image: city,
    x: 66,
    y: 62,
    tint: "from-sky/60 to-leaf/60",
    tip: "Build a solar-powered skyline.",
  },
  {
    id: "desert",
    name: "Solar Desert",
    emoji: "☀️",
    image: desert,
    x: 82,
    y: 40,
    tint: "from-sunny/80 to-coral/60",
    tip: "Harvest the sun. Very shiny.",
  },
  {
    id: "ice",
    name: "Ice Mountain",
    emoji: "❄️",
    image: ice,
    x: 55,
    y: 26,
    tint: "from-sky/70 to-berry/40",
    tip: "Cool down the glaciers.",
  },
  {
    id: "volcano",
    name: "Volcano Valley",
    emoji: "🌋",
    image: volcano,
    x: 28,
    y: 34,
    tint: "from-coral/70 to-berry/60",
    tip: "Bubbling geothermal magic awaits.",
  },
];

export function WorldMap() {
  const { character } = useCharacter();
  const { player, worlds, hydrated } = useGameProgress();
  const [selectedId, setSelectedId] = useState<WorldId>(WORLD_META[0].id);

  const WORLDS: WorldNode[] = WORLD_META.map((meta) => ({
    ...meta,
    ...worlds[meta.id],
  }));

  const selected = WORLDS.find((w) => w.id === selectedId) ?? WORLDS[0];

  const stats = { stars: player.stars, xp: player.xp, coins: player.coins, level: player.level };
  void hydrated; // hydration flag reserved for a future loading state; display defaults are safe pre-hydration

  // Sprint 4: only the Whispering Forest has a mission route implemented.
  // Every other world keeps its existing (non-navigating) button behavior
  // until its route lands in a later sprint.
  const canEnterSelected = selected.id === "forest" && selected.unlocked;

  return (
    <main className="relative min-h-dvh overflow-hidden bg-hero-gradient">
      {/* Top HUD */}
      <div className="relative z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-6">
        <Link
          to="/create"
          className="ring-focus glass-nav inline-flex h-11 items-center gap-2 rounded-2xl px-4 font-display text-sm font-semibold text-foreground/80 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>

        <div className="glass-nav flex items-center gap-2 rounded-2xl px-3 py-2 font-display text-sm font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-leaf/15 text-leaf-deep">
            {character.name?.[0]?.toUpperCase() || "R"}
          </span>
          <span className="truncate max-w-[140px] text-foreground">
            {character.name?.trim() || "Ranger"}
          </span>
          <span className="ml-1 rounded-full bg-sunny/70 px-2 py-0.5 text-xs text-bark">
            Lv {stats.level}
          </span>
        </div>

        <div className="glass-nav flex items-center gap-3 rounded-2xl px-4 py-2 font-display text-sm font-bold">
          <Stat icon={<Star className="h-4 w-4 text-sunny" />} value={stats.stars} label="Stars" />
          <span className="h-5 w-px bg-border" />
          <Stat icon={<Zap className="h-4 w-4 text-leaf-deep" />} value={stats.xp} label="XP" />
          <span className="h-5 w-px bg-border" />
          <Stat icon={<Coins className="h-4 w-4 text-coral" />} value={stats.coins} label="Coins" />
        </div>
      </div>

      {/* Map board */}
      <div className="relative mx-auto mt-6 max-w-7xl px-4 sm:px-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3rem] border-2 border-border bg-gradient-to-br from-sky/30 via-cream to-leaf/25 shadow-float">
          {/* Ocean texture */}
          <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden>
            <defs>
              <pattern id="waves" x="0" y="0" width="60" height="30" patternUnits="userSpaceOnUse">
                <path
                  d="M0 15 Q15 5 30 15 T60 15"
                  stroke="var(--sky)"
                  strokeWidth="1.5"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#waves)" />
          </svg>

          {/* Path connecting islands */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d={buildPath(WORLDS)}
              stroke="var(--sunny)"
              strokeWidth="0.8"
              strokeDasharray="1.2 1.5"
              fill="none"
              strokeLinecap="round"
              opacity="0.85"
            />
          </svg>

          {/* Islands */}
          {WORLDS.map((w, i) => (
            <IslandNode
              key={w.id}
              world={w}
              index={i}
              active={selected.id === w.id}
              onSelect={() => setSelectedId(w.id)}
            />
          ))}

          {/* Sprout tip in corner */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="pointer-events-none absolute bottom-4 right-4 flex max-w-xs items-end gap-3 sm:bottom-6 sm:right-6"
          >
            <motion.img
              src={sproutImg}
              alt=""
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="h-16 w-16 rounded-full border-4 border-white shadow-pop sm:h-20 sm:w-20"
            />
            <div className="rounded-2xl rounded-bl-sm border-2 border-border bg-white p-3 shadow-pop">
              <p className="mb-1 flex items-center gap-1 font-display text-[10px] font-bold uppercase tracking-widest text-leaf-deep">
                <Sparkles className="h-3 w-3" /> Sprout tip
              </p>
              <p className="font-display text-sm font-semibold text-foreground">{selected.tip}</p>
            </div>
          </motion.div>
        </div>

        {/* Selected world detail */}
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 grid grid-cols-1 gap-4 rounded-[2rem] border-2 border-border bg-white p-5 shadow-soft sm:grid-cols-[auto_1fr_auto] sm:items-center"
        >
          <div className="relative h-24 w-24 overflow-hidden rounded-2xl shadow-soft">
            <img src={selected.image} alt="" className="h-full w-full object-cover" />
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-t opacity-30 mix-blend-multiply",
                selected.tint,
              )}
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
              {selected.unlocked ? "Ready to play" : "Locked"}
            </p>
            <h2 className="mt-1 truncate font-display text-2xl font-bold text-foreground">
              {selected.emoji} {selected.name}
            </h2>
            <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Star className="h-4 w-4 text-sunny" /> {selected.stars}/3
              </span>
              <span className="inline-flex items-center gap-1">
                <Trophy className="h-4 w-4 text-coral" /> {selected.progress}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full max-w-xs overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-leaf transition-all"
                style={{ width: `${selected.progress}%` }}
              />
            </div>
          </div>
          {canEnterSelected ? (
            <Link
              to="/world/forest"
              className={cn(
                "ring-focus btn-bounce inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 px-5 font-display font-semibold shadow-pop",
                "border-leaf-deep/20 bg-leaf text-white",
              )}
            >
              <Sparkles className="h-4 w-4" /> Enter World
            </Link>
          ) : (
            <button
              disabled={!selected.unlocked}
              className={cn(
                "ring-focus btn-bounce inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 px-5 font-display font-semibold shadow-pop",
                selected.unlocked
                  ? "border-leaf-deep/20 bg-leaf text-white"
                  : "cursor-not-allowed border-border bg-muted text-muted-foreground",
              )}
            >
              {selected.unlocked ? (
                <>
                  <Sparkles className="h-4 w-4" /> Enter World
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Locked
                </>
              )}
            </button>
          )}
        </motion.div>
      </div>
    </main>
  );
}

function IslandNode({
  world,
  index,
  active,
  onSelect,
}: {
  world: WorldNode;
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "ring-focus group absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
        active && "z-10",
      )}
      style={{ left: `${world.x}%`, top: `${world.y}%` }}
      aria-label={`${world.name}${world.unlocked ? "" : " (locked)"}`}
      aria-pressed={active}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3 + (index % 3), repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Shadow */}
        <div className="absolute left-1/2 top-full h-3 w-16 -translate-x-1/2 rounded-full bg-black/20 blur-md sm:w-20" />

        {/* Island */}
        <div
          className={cn(
            "relative grid h-20 w-20 place-items-center overflow-hidden rounded-full border-4 shadow-pop transition-transform sm:h-28 sm:w-28",
            active
              ? "scale-110 border-white ring-4 ring-sunny/70"
              : "border-white group-hover:scale-105",
            !world.unlocked && "grayscale-[35%]",
          )}
        >
          <img src={world.image} alt="" className="h-full w-full object-cover" />
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-t opacity-30 mix-blend-multiply",
              world.tint,
            )}
          />
          {!world.unlocked && (
            <div className="absolute inset-0 grid place-items-center bg-black/40">
              <Lock className="h-6 w-6 text-white sm:h-8 sm:w-8" />
            </div>
          )}
          {world.unlocked && (
            <span
              className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-sunny text-lg shadow"
              aria-hidden
            >
              !
            </span>
          )}
        </div>

        {/* Label */}
        <div
          className={cn(
            "absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white/70 bg-white/90 px-3 py-1 font-display text-xs font-bold shadow-soft backdrop-blur",
            active ? "text-leaf-deep" : "text-foreground/80",
          )}
        >
          {world.emoji} {world.name}
        </div>
      </motion.div>
    </motion.button>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`${value} ${label}`}>
      {icon}
      <span>{value}</span>
      <span className="hidden text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:inline">
        {label}
      </span>
    </span>
  );
}

function buildPath(worlds: WorldNode[]) {
  return worlds.map((w, i) => `${i === 0 ? "M" : "L"} ${w.x} ${w.y}`).join(" ");
}
