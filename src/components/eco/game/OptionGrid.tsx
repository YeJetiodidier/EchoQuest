import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface Option<T extends string> {
  id: T;
  label?: string;
  emoji?: string;
  swatch?: string;
}

interface Props<T extends string> {
  label: string;
  icon?: ReactNode;
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  columns?: number;
}

export function OptionGrid<T extends string>({
  label,
  icon,
  options,
  value,
  onChange,
  columns = 4,
}: Props<T>) {
  return (
    <div className="rounded-3xl border-2 border-border bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center gap-2">
        {icon ? <span aria-hidden className="text-lg">{icon}</span> : null}
        <h3 className="font-display text-sm font-bold uppercase tracking-widest text-leaf-deep">
          {label}
        </h3>
      </div>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {options.map((o) => {
          const selected = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => onChange(o.id)}
              aria-pressed={selected}
              className={cn(
                "ring-focus group relative flex flex-col items-center justify-center gap-1 rounded-2xl border-2 p-2 transition-all",
                "min-h-[64px] font-display text-xs font-semibold",
                selected
                  ? "border-leaf bg-leaf/10 text-leaf-deep shadow-soft scale-[1.02]"
                  : "border-border bg-cream/60 text-foreground/70 hover:border-leaf/50 hover:-translate-y-0.5",
              )}
            >
              {o.swatch ? (
                <span
                  className="h-8 w-8 rounded-full border-2 border-white shadow"
                  style={{ background: o.swatch }}
                  aria-hidden
                />
              ) : o.emoji ? (
                <span className="text-2xl" aria-hidden>{o.emoji}</span>
              ) : null}
              {o.label ? <span>{o.label}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
