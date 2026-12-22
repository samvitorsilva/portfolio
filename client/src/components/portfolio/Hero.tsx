import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { useRef } from "react";
import { GlowCard } from "./Primitives";
import { VervfyPlayerMock } from "./VervfyMock";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const playerY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const rotateX = useMotionValue(14);
  const rotateY = useMotionValue(-10);
  const reduce = useReducedMotion();

  const onMove = (e: React.PointerEvent) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 14 - 4);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 12 + 8);
  };
  const onLeave = () => {
    rotateX.set(14);
    rotateY.set(-10);
  };

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden pt-28 sm:pt-32">
      <motion.div style={{ opacity: fade }} className="container relative z-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-signal/20 bg-signal/[0.05] px-3 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="label-mono text-signal-soft">Available for new projects</span>
          </motion.div>

          <h1 className="font-display font-semibold tracking-[-0.04em] text-white">
            <motion.span
              className="block text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.86]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
            >
              Sam
            </motion.span>
            <motion.span
              className="text-signal-gradient block text-[clamp(3.6rem,10vw,8.5rem)] italic leading-[0.86] [font-feature-settings:'ss01']"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.45 }}
            >
              Vitor Silva
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-md font-mono text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            <span className="text-signal">&gt;</span> coding and learning languages
            <span className="ml-1 inline-block h-4 w-[7px] translate-y-0.5 animate-pulse bg-signal" />
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-4 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
          >
            I build whole systems, not mockups — a personal music player with its own backend, and a
            desktop environment that runs in a browser tab.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.82, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#vervfy"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-signal px-6 py-3 text-sm font-semibold text-black shadow-[0_0_40px_rgba(92,200,255,0.35)] transition-all hover:shadow-[0_0_60px_rgba(92,200,255,0.6)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              See the work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="https://github.com/samvitorsilva"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-medium text-white backdrop-blur transition-colors hover:border-signal/40 hover:bg-signal/[0.06]"
            >
              <Github className="h-4 w-4" />
              github.com/samvitorsilva
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          </motion.div>
        </div>

        <motion.div
          style={{ y: playerY, rotateX, rotateY, transformPerspective: 1400 }}
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(92,200,255,0.22),transparent)] blur-2xl" />
          <GlowCard radius={26} tilt={false} innerClassName="bg-black/80 backdrop-blur-xl">
            <VervfyPlayerMock />
          </GlowCard>
          <div className="absolute -bottom-5 -left-6 hidden rounded-full border border-signal/20 bg-black/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-signal-soft backdrop-blur sm:block">
            Vervfy · live
          </div>
          <div className="absolute -right-4 -top-5 hidden rounded-full border border-white/10 bg-black/80 px-3 py-1.5 font-mono text-[10px] text-muted-foreground backdrop-blur sm:block">
            Web Audio API
          </div>
        </motion.div>
      </motion.div>

      {/* bottom marquee strip */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/5 py-3">
        <div className="marquee-mask flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 gap-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-white/30">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="flex shrink-0 gap-10">
                {["Python", "FastAPI", "Next.js", "React", "TypeScript", "PostgreSQL", "Web Audio", "Postgres", "Supabase", "Motion", "Tailwind", "Alembic", "Uvicorn", "JavaScript", "CSS", "SQLAlchemy"].map((t) => (
                  <span key={t} className="flex items-center gap-10">
                    {t}
                    <span className="text-signal">◆</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
