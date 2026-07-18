import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import forest from "@/assets/world-forest.jpg";
import coral from "@/assets/world-coral.jpg";
import city from "@/assets/world-city.jpg";
import desert from "@/assets/world-desert.jpg";
import ice from "@/assets/world-ice.jpg";
import volcano from "@/assets/world-volcano.jpg";

type World = {
  name: string;
  tag: string;
  description: string;
  image: string;
  accent: string;
  emoji: string;
};

const worlds: World[] = [
  { name: "Whispering Forest", tag: "Biodiversity", description: "Meet talking trees and protect endangered animals.", image: forest, accent: "from-leaf/70 to-leaf-deep/60", emoji: "🌳" },
  { name: "Coral Island", tag: "Oceans", description: "Dive deep to save reefs from plastic invaders.", image: coral, accent: "from-sky/70 to-berry/50", emoji: "🐠" },
  { name: "Green City", tag: "Urban Life", description: "Design a city that runs on sunshine and bikes.", image: city, accent: "from-sky/60 to-leaf/60", emoji: "🏙️" },
  { name: "Solar Desert", tag: "Renewables", description: "Harness the sun and befriend hidden cactus critters.", image: desert, accent: "from-sunny/80 to-coral/60", emoji: "☀️" },
  { name: "Ice Mountain", tag: "Climate", description: "Help polar friends before the glaciers melt away.", image: ice, accent: "from-sky/70 to-berry/40", emoji: "❄️" },
  { name: "Volcano Valley", tag: "Earth Power", description: "Discover geothermal magic in bubbling lava lands.", image: volcano, accent: "from-coral/70 to-berry/60", emoji: "🌋" },
];

export function WorldsSection() {
  return (
    <section id="worlds" aria-labelledby="worlds-title" className="relative py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
              Six magical worlds
            </p>
            <h2 id="worlds-title" className="mt-2 max-w-2xl font-display text-3xl font-bold sm:text-5xl">
              Explore worlds that mirror our real planet.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Each world unlocks a chapter of Earth's story — from coral reefs to
            volcano valleys — with a dozen mini-quests inside.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {worlds.map((w, i) => (
            <motion.li
              key={w.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className="ring-focus group relative block h-full w-full overflow-hidden rounded-[2rem] border-2 border-border bg-card text-left shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-float"
                aria-label={`Enter ${w.name}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={w.image}
                    alt={`${w.name} illustration`}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${w.accent} opacity-30 mix-blend-multiply`} />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-bold text-foreground shadow-soft backdrop-blur">
                    <span aria-hidden>{w.emoji}</span> {w.tag}
                  </span>
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-foreground shadow-soft backdrop-blur transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold">{w.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{w.description}</p>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
