import { motion } from "framer-motion";
import type { CollectibleItemDef } from "@/types/gameplay";

/**
 * A single clickable collectible. Purely generic — knows nothing about
 * "trash" or "Forest"; it just renders whatever icon/label/position the
 * data gives it and reports a click back to the parent.
 */
export function CollectibleItem({
  item,
  index,
  onCollect,
}: {
  item: CollectibleItemDef;
  index: number;
  onCollect: (id: string) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onCollect(item.id)}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0, rotate: 15 }}
      transition={{ delay: 0.05 * index, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.85 }}
      className="ring-focus btn-bounce absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-white/90 text-2xl shadow-pop backdrop-blur transition-transform hover:scale-110 sm:h-16 sm:w-16"
      style={{ left: `${item.x}%`, top: `${item.y}%` }}
      aria-label={`Collect ${item.label}`}
    >
      {item.icon}
    </motion.button>
  );
}
