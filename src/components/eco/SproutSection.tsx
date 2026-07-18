import { motion } from "framer-motion";
import { MessageCircle, Sparkles, Heart } from "lucide-react";
import { EcoButton } from "./Button";
import sprout from "@/assets/sprout-portrait.png";

const features = [
  { icon: MessageCircle, text: "Chats like a kind, curious friend — never a lecture." },
  { icon: Sparkles, text: "Turns real-world questions into playful quests." },
  { icon: Heart, text: "Celebrates every small eco-action with big joy." },
];

export function SproutSection() {
  return (
    <section id="sprout" aria-labelledby="sprout-title" className="relative overflow-hidden py-20 sm:py-28">
      {/* Big soft backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[80%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-[6rem] bg-gradient-to-br from-leaf/15 via-sunny/25 to-sky/20" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="blob absolute inset-0 -z-10 bg-leaf/30" />
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="overflow-hidden rounded-[3rem] border-4 border-white shadow-float"
          >
            <img
              src={sprout}
              alt="Sprout, the friendly leaf AI companion"
              width={1008}
              height={1008}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Speech bubble */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute -top-4 right-2 rounded-3xl rounded-br-md border-2 border-white bg-white px-4 py-3 shadow-pop sm:-right-6"
          >
            <p className="font-display text-sm font-bold text-foreground">
              Hi! I'm Sprout 🌱
            </p>
            <p className="text-xs text-muted-foreground">Ready for our first quest?</p>
          </motion.div>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep"
          >
            Meet your AI companion
          </motion.p>
          <motion.h2
            id="sprout-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, duration: 0.6 }}
            className="text-balance mt-3 font-display text-4xl font-bold sm:text-5xl"
          >
            Sprout grows with your child — one act of kindness at a time.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-5 max-w-xl text-lg text-muted-foreground"
          >
            Sprout is a magical AI friend designed with child psychologists. It
            listens, encourages, and sparks curiosity about the world — turning
            everyday moments into little eco-adventures.
          </motion.p>

          <ul className="mt-8 space-y-3">
            {features.map(({ icon: Icon, text }, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-leaf/15 text-leaf-deep">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <p className="pt-1.5 text-base text-foreground/80">{text}</p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10">
            <EcoButton size="lg" icon={<Sparkles className="h-5 w-5" />}>
              Say hello to Sprout
            </EcoButton>
          </div>
        </div>
      </div>
    </section>
  );
}
