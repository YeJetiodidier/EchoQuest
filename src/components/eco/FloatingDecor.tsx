import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Item = { top: string; left?: string; right?: string; delay: number; size: number; kind: "leaf" | "sparkle" | "cloud" | "drop" };

const items: Item[] = [
  { top: "12%", left: "6%", delay: 0, size: 44, kind: "leaf" },
  { top: "24%", right: "10%", delay: 0.8, size: 34, kind: "sparkle" },
  { top: "62%", left: "4%", delay: 0.4, size: 52, kind: "cloud" },
  { top: "78%", right: "6%", delay: 1.2, size: 40, kind: "drop" },
  { top: "42%", right: "22%", delay: 0.2, size: 28, kind: "sparkle" },
  { top: "8%", right: "34%", delay: 1.5, size: 30, kind: "leaf" },
];

function Shape({ kind, size }: { kind: Item["kind"]; size: number }) {
  const s = { width: size, height: size };
  if (kind === "leaf")
    return (
      <svg viewBox="0 0 32 32" style={s} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
          d="M4 28c0-13 11-24 24-24 0 13-11 24-24 24Z"
          fill="var(--leaf)"
          opacity="0.85"
        />
        <path d="M6 26c8-8 14-14 20-20" stroke="var(--leaf-deep)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  if (kind === "sparkle")
    return (
      <svg viewBox="0 0 32 32" style={s} fill="none" aria-hidden>
        <path d="M16 3l2.3 8.7L27 14l-8.7 2.3L16 25l-2.3-8.7L5 14l8.7-2.3L16 3Z" fill="var(--sunny)" />
      </svg>
    );
  if (kind === "cloud")
    return (
      <svg viewBox="0 0 48 32" style={s} fill="none" aria-hidden>
        <ellipse cx="16" cy="20" rx="12" ry="10" fill="white" />
        <ellipse cx="30" cy="18" rx="14" ry="12" fill="white" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 32" style={s} fill="none" aria-hidden>
      <path d="M12 2c6 8 10 13 10 19a10 10 0 1 1-20 0C2 15 6 10 12 2Z" fill="var(--sky)" />
    </svg>
  );
}

export function FloatingDecor({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {items.map((it, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: it.top, left: it.left, right: it.right }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: [0, -14, 0],
            rotate: [0, it.kind === "sparkle" ? 20 : 8, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: it.delay },
            y: { duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: it.delay },
            rotate: { duration: 8 + i, repeat: Infinity, ease: "easeInOut", delay: it.delay },
          }}
        >
          <Shape kind={it.kind} size={it.size} />
        </motion.div>
      ))}
    </div>
  );
}
