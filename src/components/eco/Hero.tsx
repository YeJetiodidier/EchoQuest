import { motion } from "framer-motion";
import { Play, Sparkles, Award, Shield, Star } from "lucide-react";
import { EcoButton } from "./Button";
import { FloatingDecor } from "./FloatingDecor";
import heroImg from "@/assets/hero-ranger-sprout.png";

const badges = [
  { icon: Award, label: "Kids Design Award" },
  { icon: Shield, label: "COPPA Safe" },
  { icon: Star, label: "4.9 Parent Rated" },
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export function Hero() {
  return (
    <section id="top" className="bg-hero-gradient relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <FloatingDecor />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div className="relative z-10">
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border-2 border-leaf/30 bg-white/70 px-4 py-1.5 shadow-soft backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-leaf-deep" aria-hidden />
            <span className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
              New · Chapter One is live
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            custom={1}
            initial="hidden"
            animate="show"
            className="text-balance mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl"
          >
            Save the planet,{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-leaf-deep">one adventure</span>
              <svg
                aria-hidden
                viewBox="0 0 300 20"
                className="absolute -bottom-2 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 12 Q75 2 150 10 T298 8"
                  stroke="var(--sunny)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{" "}
            at a time.
          </motion.h1>

          <motion.p
            variants={fade}
            custom={2}
            initial="hidden"
            animate="show"
            className="text-balance mt-6 max-w-xl font-sans text-lg text-foreground/70 sm:text-xl"
          >
            EcoQuest AI is a magical journey for kids 6–10. Explore six vibrant
            worlds, play mini-games, and grow alongside Sprout — your very own AI
            companion who teaches you how to protect our real planet.
          </motion.p>

          <motion.div
            variants={fade}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <EcoButton size="lg" icon={<Sparkles className="h-5 w-5" />} onClick={() => window.location.assign("/create")}>
              Start Adventure
            </EcoButton>
            <EcoButton size="lg" variant="secondary" icon={<Play className="h-5 w-5 fill-current" />}>
              Watch Demo
            </EcoButton>
          </motion.div>

          <motion.ul
            variants={fade}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {badges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-border bg-white/70 px-3 py-1.5 shadow-soft backdrop-blur"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-sunny/60">
                  <Icon className="h-3.5 w-3.5 text-bark" aria-hidden />
                </span>
                <span className="font-display text-xs font-semibold text-foreground/80">
                  {label}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          {/* Blob backdrops */}
          <div className="blob absolute -inset-6 -z-10 bg-sunset-gradient opacity-70 blur-2xl" />
          <div className="blob absolute inset-0 -z-10 bg-leaf/25" />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-[3rem] border-4 border-white bg-white/40 shadow-float"
          >
            <img
              src={heroImg}
              alt="Eco Ranger explorer standing with Sprout, a glowing leaf AI companion, in an enchanted forest"
              width={1200}
              height={1408}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute -left-4 top-10 hidden rounded-2xl border-2 border-white bg-white/90 px-3 py-2 shadow-pop backdrop-blur sm:block"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-leaf/20 text-lg">🌱</span>
              <div>
                <div className="font-display text-xs font-bold text-foreground">+120 XP</div>
                <div className="font-sans text-[10px] text-muted-foreground">Planted a tree</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute -right-4 bottom-10 hidden rounded-2xl border-2 border-white bg-white/90 px-3 py-2 shadow-pop backdrop-blur sm:block"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-sky/30 text-lg">💧</span>
              <div>
                <div className="font-display text-xs font-bold text-foreground">Quest done!</div>
                <div className="font-sans text-[10px] text-muted-foreground">Ocean cleanup</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
