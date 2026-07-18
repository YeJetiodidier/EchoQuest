import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, ChevronDown, Globe } from "lucide-react";
import { Logo } from "./Logo";
import { EcoButton } from "./Button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Worlds", href: "#worlds" },
  { label: "Meet Sprout", href: "#sprout" },
  { label: "Parents", href: "#parents" },
  { label: "Teachers", href: "#teachers" },
  { label: "About", href: "#about" },
];

const languages = ["EN", "FR", "ES", "DE", "IT", "PT", "JP"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav
        className={cn(
          "glass-nav flex w-full max-w-6xl items-center justify-between rounded-3xl px-3 py-2 transition-all sm:px-4",
          scrolled && "shadow-pop",
        )}
        aria-label="Primary"
      >
        <a href="#top" className="ring-focus rounded-2xl" aria-label="EcoQuest AI home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="ring-focus rounded-xl px-4 py-2 font-display text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Language selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setLangOpen((v) => !v)}
              onBlur={() => setTimeout(() => setLangOpen(false), 150)}
              className="ring-focus flex h-10 items-center gap-1.5 rounded-xl border-2 border-border bg-white/70 px-3 font-display text-sm font-semibold text-foreground/80 hover:border-leaf/50"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <Globe className="h-4 w-4" aria-hidden />
              {lang}
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-28 overflow-hidden rounded-2xl border border-border bg-white p-1 shadow-pop"
                  role="listbox"
                >
                  {languages.map((l) => (
                    <li key={l}>
                      <button
                        onMouseDown={() => setLang(l)}
                        className={cn(
                          "flex w-full items-center rounded-xl px-3 py-2 text-left font-display text-sm font-semibold transition-colors",
                          l === lang
                            ? "bg-leaf/10 text-leaf-deep"
                            : "hover:bg-muted",
                        )}
                        role="option"
                        aria-selected={l === lang}
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <EcoButton size="md" icon={<Sparkles className="h-4 w-4" />} className="hidden md:inline-flex" onClick={() => window.location.assign("/create")}>
            Start Adventure
          </EcoButton>

          <button
            onClick={() => setOpen((v) => !v)}
            className="ring-focus grid h-11 w-11 place-items-center rounded-2xl border-2 border-border bg-white/70 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-3 top-[76px] rounded-3xl border border-border bg-white p-3 shadow-float lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="ring-focus block rounded-2xl px-4 py-3 font-display text-base font-semibold text-foreground hover:bg-muted"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-border pt-3">
              <EcoButton size="lg" icon={<Sparkles className="h-5 w-5" />} className="w-full" onClick={() => window.location.assign("/create")}>
                Start Adventure
              </EcoButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
