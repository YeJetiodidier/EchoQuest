import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { EcoButton } from "@/components/eco/Button";
import { Character } from "./Character";
import { useCharacter } from "@/hooks/useCharacter";
import sproutImg from "@/assets/sprout-portrait.png";

export function StoryIntro() {
  const navigate = useNavigate();
  const { character, hydrated } = useCharacter();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => setStep(1), 600);
    return () => window.clearTimeout(t);
  }, []);

  const displayName = character.name?.trim() || "young Eco Ranger";

  const lines = [
    `Hello, ${displayName}!`,
    "I'm Sprout — your AI companion.",
    "Together we will restore forests, oceans, and wildlife.",
    "Your first mission is waiting…",
  ];

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#0b1a15] text-white">
      {/* Cinematic backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_20%_10%,rgba(90,183,224,0.35),transparent_60%),radial-gradient(900px_500px_at_80%_90%,rgba(91,180,106,0.4),transparent_60%)]" />
      {/* Floating particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-1.5 w-1.5 rounded-full bg-sunny/70"
          style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
          animate={{ y: [-10, 10, -10], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 4 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        />
      ))}

      {/* Dark vignette */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col items-center justify-center px-6 py-16">
        {/* Character silhouette on stage */}
        {hydrated && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-6 bottom-24 hidden md:block"
          >
            <div className="relative">
              <div className="absolute -inset-6 rounded-full bg-leaf/25 blur-2xl" />
              <Character character={character} size={220} />
            </div>
          </motion.div>
        )}

        {/* Sprout entrance */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              key="sprout"
              initial={{ opacity: 0, y: -80, scale: 0.4, rotate: -20 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="absolute -inset-8 rounded-full bg-leaf/40 blur-3xl" />
                <img
                  src={sproutImg}
                  alt="Sprout, your AI companion"
                  className="relative h-40 w-40 rounded-full border-4 border-white/70 object-cover shadow-float sm:h-52 sm:w-52"
                />
                <span className="absolute -right-3 -top-3 grid h-11 w-11 place-items-center rounded-full bg-sunny text-lg shadow-pop" aria-hidden>
                  <Sparkles className="h-5 w-5 text-bark" />
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dialogue */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-8 w-full max-w-2xl rounded-[2rem] border-2 border-white/20 bg-white/10 p-6 backdrop-blur-xl sm:p-8"
        >
          <p className="mb-2 font-display text-xs font-bold uppercase tracking-widest text-sunny">
            Sprout
          </p>
          <div className="space-y-2">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + i * 0.5, duration: 0.5 }}
                className="font-display text-xl font-semibold text-white sm:text-2xl"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 + lines.length * 0.5 + 0.2 }}
            className="mt-6 flex flex-wrap items-center justify-end gap-3"
          >
            <button
              onClick={() => navigate({ to: "/map" })}
              className="ring-focus rounded-2xl px-4 py-2 font-display text-sm font-semibold text-white/70 hover:text-white"
            >
              Skip
            </button>
            <EcoButton
              size="lg"
              iconRight={<ArrowRight className="h-5 w-5" />}
              onClick={() => navigate({ to: "/map" })}
            >
              Continue
            </EcoButton>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
