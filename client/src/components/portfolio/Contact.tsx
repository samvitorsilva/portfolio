import { motion } from "motion/react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { Reveal } from "./Primitives";

export function Contact() {
  return (
    <footer id="contact" className="relative z-10 scroll-mt-28 overflow-hidden border-t border-white/5 pt-28 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 bottom-[-40%] -z-10 h-[80%] bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" />
      <div className="container">
        <Reveal>
          <p className="label-mono text-signal">06 / Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,8vw,7rem)] font-semibold leading-[0.9] tracking-tight text-white">
            Got an idea?
            <br />
            <span className="text-signal-gradient italic">Let's build it whole.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-md text-lg text-white/60">
            The fastest way to reach me is on GitHub — open an issue, a discussion, or just say hi.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {[
            { href: "https://github.com/samvitorsilva", icon: Github, label: "GitHub", sub: "@samvitorsilva" },
            { href: "https://vervfy.com", icon: Globe, label: "Vervfy", sub: "vervfy.com · live" },
          ].map((c, i) => (
            <Reveal key={c.label} delay={0.15 + i * 0.06}>
              <motion.a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                className="glass-sheen group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-signal/40 hover:bg-signal/[0.05]"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-signal/20 bg-signal/[0.06] text-signal">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-white">{c.label}</p>
                    <p className="font-mono text-[12px] text-muted-foreground">{c.sub}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal" />
              </motion.a>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-white/5 py-8 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sam Vitor Silva</p>
          <p>Built with React, Tailwind & Motion</p>
        </div>
      </div>

      {/* giant wordmark */}
      <div aria-hidden className="select-none overflow-hidden">
        <p className="-mb-[0.18em] whitespace-nowrap text-center font-display text-[22vw] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(92,200,255,0.12)]">
          SAM.SILVA
        </p>
      </div>
    </footer>
  );
}
