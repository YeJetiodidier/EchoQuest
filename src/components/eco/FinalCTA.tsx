import { motion } from "framer-motion";
import { Sparkles, Play } from "lucide-react";
import { EcoButton } from "./Button";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="px-6 py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] border-4 border-white bg-sunset-gradient p-10 shadow-float sm:p-16"
      >
        {/* Decor */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/25 blur-2xl" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-leaf/40 blur-3xl" />
        </div>

        <div className="relative text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 bg-white/70 px-4 py-1.5 backdrop-blur">
            <Sparkles className="h-4 w-4 text-leaf-deep" aria-hidden />
            <span className="font-display text-xs font-bold uppercase tracking-widest text-bark">
              Your quest awaits
            </span>
          </span>

          <h2
            id="cta-title"
            className="text-balance mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-foreground sm:text-6xl"
          >
            Begin the adventure that grows a greener world.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-foreground/70">
            Free to play. Safe by design. Loved by families in over 40 countries.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <EcoButton size="lg" icon={<Sparkles className="h-5 w-5" />} onClick={() => window.location.assign("/create")}>
              Start Adventure
            </EcoButton>
            <EcoButton size="lg" variant="secondary" icon={<Play className="h-5 w-5 fill-current" />}>
              Watch Demo
            </EcoButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
