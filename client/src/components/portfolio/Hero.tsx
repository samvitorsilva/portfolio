import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { Panel } from "./Primitives";
import { VervfyPlayerMock } from "./VervfyMock";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section id="top" className="container relative z-10 flex min-h-[100svh] flex-col justify-center pb-20 pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl">
            Sam Vitor Silva
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/75">
            I build the whole thing: a personal music player with its own backend, and a desktop
            environment that runs in a browser tab.
          </p>
          <p className="mt-6 text-[15px] text-muted-foreground">
            Currently coding and learning languages.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#vervfy"
              className="portfolio-button inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-semibold text-ink"
            >
              See the work <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/samvitorsilva"
              target="_blank"
              rel="noreferrer"
              className="portfolio-button-ghost inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/75"
            >
              <Github className="h-4 w-4" />
              github.com/samvitorsilva
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(92,200,255,0.12),transparent)]" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0.12, visualDuration: 0.7, delay: 0.1 }}
          >
            <Panel className="bg-navy/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
              <VervfyPlayerMock />
            </Panel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
