import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface EcoButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-leaf text-white shadow-pop hover:brightness-105 border-2 border-leaf-deep/20",
  secondary:
    "bg-white text-foreground border-2 border-border shadow-soft hover:border-leaf/50",
  ghost:
    "bg-transparent text-foreground hover:bg-muted",
  outline:
    "bg-transparent text-foreground border-2 border-foreground/15 hover:border-foreground/40",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm gap-1.5 rounded-xl",
  md: "h-12 px-6 text-base gap-2 rounded-2xl",
  lg: "h-14 px-8 text-lg gap-2.5 rounded-2xl",
};

export const EcoButton = forwardRef<HTMLButtonElement, EcoButtonProps>(
  ({ variant = "primary", size = "md", icon, iconRight, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-display font-semibold tracking-tight",
          "btn-bounce ring-focus select-none whitespace-nowrap",
          "disabled:opacity-60 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {icon ? <span aria-hidden className="inline-flex shrink-0">{icon}</span> : null}
        <span>{children}</span>
        {iconRight ? <span aria-hidden className="inline-flex shrink-0">{iconRight}</span> : null}
      </button>
    );
  },
);
EcoButton.displayName = "EcoButton";
