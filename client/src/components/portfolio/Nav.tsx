import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "./Primitives";

const LINKS = [
  { href: "#vervfy", label: "Vervfy" },
  { href: "#novae", label: "Novae-OS" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 32));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "mx-auto flex max-w-[1240px] items-center justify-between px-4 py-4 transition-colors duration-200 sm:px-6 lg:px-8",
          scrolled && "bg-ink/85 backdrop-blur-md"
        )}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <LogoMark className="h-7 w-7" />
          <span className="font-display text-[15px] font-semibold tracking-tight text-white">
            Sam Vitor Silva
          </span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/samvitorsilva"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          </li>
        </ul>

        <button
          className="grid h-9 w-9 place-items-center rounded-lg text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="border-b border-white/[0.07] bg-ink px-4 pb-4 md:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-white/80"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
