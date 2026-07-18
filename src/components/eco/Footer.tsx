import { Logo } from "./Logo";

const groups = [
  {
    title: "Explore",
    links: [
      { label: "Worlds", href: "#worlds" },
      { label: "Meet Sprout", href: "#sprout" },
      { label: "About", href: "#about" },
    ],
  },
  {
    title: "Families",
    links: [
      { label: "Parents", href: "#parents" },
      { label: "Teachers", href: "#teachers" },
      { label: "Community", href: "#community" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Kids Safety", href: "#safety" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="about" className="border-t border-border bg-cream/60 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              EcoQuest AI is a magical learning adventure for children 6–10,
              designed with educators to grow a generation that loves the Earth.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-sm items-center gap-2 rounded-full border-2 border-border bg-white p-1.5 shadow-soft"
              aria-label="Subscribe for updates"
            >
              <input
                type="email"
                required
                placeholder="parent@earth.com"
                aria-label="Email address"
                className="ring-focus min-w-0 flex-1 rounded-full bg-transparent px-4 py-2 font-sans text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="ring-focus btn-bounce rounded-full bg-leaf px-5 py-2 font-display text-sm font-bold text-white shadow-pop"
              >
                Join
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title}>
                <h3 className="font-display text-xs font-bold uppercase tracking-widest text-leaf-deep">
                  {g.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="ring-focus rounded-md font-sans text-sm text-foreground/70 transition-colors hover:text-leaf-deep"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} EcoQuest AI. Made with 🌱 for the next generation.
          </p>
          <div className="flex items-center gap-4 font-sans text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-leaf" /> COPPA · GDPR-K compliant
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Carbon-neutral hosting</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
