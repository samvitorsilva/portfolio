import { motion } from "motion/react";
import { ArrowUpRight, Github, Globe, Mail } from "lucide-react";
import { Reveal } from "./Primitives";

export function Contact() {
  return (
    <footer id="contact" className="relative z-10 scroll-mt-28 overflow-hidden border-t border-white/5 pt-20 sm:pt-28 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 bottom-[-40%] -z-10 h-[80%] bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" />
      <div className="container">
        <Reveal>
          <p className="label-mono text-signal">06 / Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,10vw,7rem)] font-semibold leading-[0.95] tracking-tight text-white">
            Got an idea?
            <br />
            <span className="text-signal-gradient italic">Let's build it whole.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-md text-base text-white/60 sm:text-lg">
            The fastest way to reach me is email — for roles, freelance work, or just to talk systems.
            I'm also on GitHub if you'd rather look at the code first.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "mailto:samuelvitorsilva70@gmail.com", icon: Mail, label: "Email", sub: "samuelvitorsilva70@gmail.com", external: false },
            { href: "https://github.com/samvitorsilva", icon: Github, label: "GitHub", sub: "@samvitorsilva", external: true },
            { href: "https://vervfy.com", icon: Globe, label: "Vervfy", sub: "vervfy.com · live", external: true },
          ].map((c, i) => (
            <Reveal key={c.label} delay={0.15 + i * 0.06}>
              <motion.a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                whileHover={{ y: -4 }}
                className="glass-sheen group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-signal/40 hover:bg-signal/[0.05] sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-signal/20 bg-signal/[0.06] text-signal sm:h-12 sm:w-12">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-white">{c.label}</p>
                    <p className="break-all font-mono text-[12px] text-muted-foreground">{c.sub}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal" />
              </motion.a>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/5 py-8 font-mono text-[11px] text-muted-foreground sm:mt-24 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sam Silva</p>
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
