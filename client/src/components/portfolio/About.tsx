import { motion } from "motion/react";
import { Braces, Languages, Terminal } from "lucide-react";
import { GlowCard, Reveal, SectionHeading } from "./Primitives";

const TRAITS = [
  {
    icon: Braces,
    title: "Build from the ground up",
    body: "Auth, streaming, storage, UI — I'd rather own the whole stack than glue together someone else's.",
  },
  {
    icon: Languages,
    title: "Always learning",
    body: "New languages, human or programming. Every project is a reason to learn one more.",
  },
  {
    icon: Terminal,
    title: "Detail as default",
    body: "Keyboard shortcuts, offline fallbacks, byte-range seeking. The small things make software feel alive.",
  },
];

const TIMELINE = [
  { date: "2026 · 05", text: "Started on GitHub" },
  { date: "2026 · 07", text: "Shipped Novae-OS, a desktop in the browser" },
  { date: "2026 · 09", text: "Started Vervfy — FastAPI + Next.js" },
  { date: "Now", text: "Building, refining, learning" },
];

export function About() {
  return (
    <section className="container relative z-10 py-20 sm:py-28 md:py-40">
      <SectionHeading
        id="about"
        index="01"
        eyebrow="About"
        title={
          <>
            An engineer who ships{" "}
            <span className="text-signal-gradient italic">the whole machine.</span>
          </>
        }
        description="I'm Sam — a developer who likes to take an idea all the way from the first line of a backend to the last pixel of the interface. Most of my work lives in the browser: players, desktops, apps that feel like apps."
      />

      <div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="hidden md:block" />
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="grid gap-4">
            {TRAITS.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08}>
                <GlowCard innerClassName="flex gap-4 p-5 sm:gap-5 sm:p-6">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-signal/20 bg-signal/[0.06] text-signal">
                    <t.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-white">{t.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <GlowCard tilt={false} innerClassName="p-6">
              <p className="label-mono mb-6 text-signal">System log</p>
              <ol className="relative space-y-6 border-l border-signal/15 pl-6">
                {TIMELINE.map((t, i) => (
                  <motion.li
                    key={t.date}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="relative"
                  >
                    <span className="absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full border border-signal bg-black shadow-[0_0_12px_#5cc8ff]" />
                    <p className="font-mono text-[11px] text-signal-soft">{t.date}</p>
                    <p className="mt-1 text-sm text-white/80">{t.text}</p>
                  </motion.li>
                ))}
              </ol>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
