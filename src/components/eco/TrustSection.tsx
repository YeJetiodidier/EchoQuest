import { motion } from "framer-motion";
import { Brain, Gamepad2, Leaf, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: Brain,
    title: "AI Powered Learning",
    text: "Sprout adapts every quest to your child's pace and curiosity.",
    color: "bg-berry/15 text-berry",
  },
  {
    icon: Gamepad2,
    title: "Learn Through Play",
    text: "Mini-games, stories and puzzles turn lessons into adventures.",
    color: "bg-sky/25 text-sky",
  },
  {
    icon: Leaf,
    title: "Environmental Education",
    text: "Aligned with real UNESCO sustainability goals for ages 6–10.",
    color: "bg-leaf/20 text-leaf-deep",
  },
  {
    icon: ShieldCheck,
    title: "Safe for Kids",
    text: "No ads. No trackers. COPPA & GDPR-K compliant by design.",
    color: "bg-sunny/40 text-bark",
  },
];

export function TrustSection() {
  return (
    <section aria-labelledby="trust-title" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
            Why families love EcoQuest
          </p>
          <h2 id="trust-title" className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Built to delight kids and reassure grown-ups.
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text, color }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-3xl border-2 border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-leaf/40 hover:shadow-pop"
            >
              <span className={`inline-grid h-12 w-12 place-items-center rounded-2xl ${color}`}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
