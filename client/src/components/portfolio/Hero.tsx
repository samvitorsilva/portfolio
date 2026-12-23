import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlowCard } from "./Primitives";
import { VervfyScreenshot } from "./VervfyMock";

const EASE = [0.16, 1, 0.3, 1] as const;
const STATUS_TEXT = "coding and learning languages";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const playerY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const finePointer = typeof window !== "undefined" && window.innerWidth >= 1024 && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const rotateX = useMotionValue(finePointer ? 14 : 0);
  const rotateY = useMotionValue(finePointer ? -10 : 0);
  const reduce = useReducedMotion();
  const [typedStatus, setTypedStatus] = useState(reduce ? STATUS_TEXT : "");

  useEffect(() => {
    if (reduce) {
      setTypedStatus(STATUS_TEXT);
      return;
    }

    setTypedStatus("");
    let index = 0;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1;
        setTypedStatus(STATUS_TEXT.slice(0, index));
        if (index >= STATUS_TEXT.length && interval) window.clearInterval(interval);
      }, 42);
    }, 720);

    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [reduce]);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !finePointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 14 - 4);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * 12 + 8);
  };
  const onLeave = () => {
    rotateX.set(finePointer ? 14 : 0);
    rotateY.set(finePointer ? -10 : 0);
  };

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-24 sm:pt-32 lg:min-h-[100svh]">
      <motion.div style={{ opacity: fade }} className="container relative z-10 grid items-center gap-10 sm:gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div>
          <h1 className="font-display font-semibold tracking-[-0.04em] text-white">
            <motion.span
              className="block text-[clamp(3.2rem,14vw,8.5rem)] leading-[0.9]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.35 }}
            >
              Sam
            </motion.span>
            <motion.span
              className="text-signal-gradient block text-[clamp(3.2rem,14vw,8.5rem)] italic leading-[0.9] [font-feature-settings:'ss01']"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.45 }}
            >
              Silva
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-md font-mono text-sm leading-relaxed text-muted-foreground sm:text-base"
            aria-live="polite"
          >
            <span className="text-signal">&gt;</span> {typedStatus}
            <span className="ml-1 inline-block h-4 w-[7px] translate-y-0.5 animate-pulse bg-signal" aria-hidden />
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
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#vervfy"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-signal px-6 py-3 text-sm font-semibold text-black shadow-[0_0_40px_rgba(92,200,255,0.35)] transition-all hover:shadow-[0_0_60px_rgba(92,200,255,0.6)] sm:justify-start"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              See the work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="https://github.com/samvitorsilva"
              target="_blank"
              rel="noreferrer"
              className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-medium text-white backdrop-blur transition-colors hover:border-signal/40 hover:bg-signal/[0.06] sm:justify-start"
            >
              <Github className="h-4 w-4 shrink-0" />
              <span className="truncate">github.com/samvitorsilva</span>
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
            <VervfyScreenshot eager />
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
      <div className="relative mt-16 border-t border-white/5 py-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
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
