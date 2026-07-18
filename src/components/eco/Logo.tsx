import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="relative grid h-10 w-10 place-items-center rounded-2xl bg-leaf text-white shadow-pop"
      >
        {/* Sprout mark */}
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 27V15"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M16 15c0-4 3-7 7-7 0 4-3 7-7 7Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M16 17c0-4-3-7-7-7 0 4 3 7 7 7Z"
            fill="currentColor"
            opacity="0.7"
          />
        </svg>
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-sunny ring-2 ring-background" />
      </span>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-tight text-foreground">
          EcoQuest
        </span>
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-leaf-deep">
          AI Adventure
        </span>
      </div>
    </div>
  );
}
