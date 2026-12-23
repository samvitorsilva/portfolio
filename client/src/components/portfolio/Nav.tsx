import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Github, Languages, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export function Nav() {
  const { dict, locale, toggleLocale } = useLanguage();
  const LINKS = [
    { href: "#about", label: dict.nav.about },
    { href: "#vervfy", label: dict.nav.vervfy },
    { href: "#novae", label: dict.nav.novae },
    { href: "#explore", label: dict.nav.inside },
    { href: "#github", label: dict.nav.github },
    { href: "#contact", label: dict.nav.contact },
  ];
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pt-4"
    >
      <nav
        className={cn(
          "glass-sheen flex w-full max-w-3xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500",
          scrolled
            ? "border-signal/15 bg-black/70 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <a href="#top" className="flex items-center gap-2.5 pl-1">
          <span className="font-display text-[13px] font-semibold tracking-tight text-white">
            Sam <span className="text-signal">Silva</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLocale}
            aria-label={dict.nav.language}
            title={dict.nav.language}
            className="flex h-10 items-center gap-1.5 rounded-full border border-white/10 px-2.5 font-mono text-[11px] font-semibold text-white/70 transition-colors hover:border-signal/40 hover:text-signal"
          >
            <Languages className="h-4 w-4" />
            {locale === "pt-BR" ? "PT" : "EN"}
          </button>
          <a
            href="https://github.com/samvitorsilva"
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-signal/40 hover:text-signal md:flex"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={dict.nav.menu}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute inset-x-3 top-[4.5rem] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-signal/15 bg-black/85 p-2 backdrop-blur-xl sm:inset-x-4 md:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
