import { motion } from "motion/react";
import { Braces, Languages, Terminal } from "lucide-react";
import { GlowCard, Reveal, SectionHeading } from "./Primitives";
import { useLanguage } from "@/i18n/LanguageContext";

const TRAIT_ICONS = [Braces, Languages, Terminal];

export function About() {
  const { dict } = useLanguage();
  const TRAITS = dict.about.traits.map((t, i) => ({ ...t, icon: TRAIT_ICONS[i] }));
  const TIMELINE = dict.about.timeline;
  return (
    <section className="container relative z-10 py-20 sm:py-28 md:py-40">
      <SectionHeading
        id="about"
        index="01"
        eyebrow={dict.about.eyebrow}
        title={
          <>
            {dict.about.titlePre}{" "}
            <span className="text-signal-gradient italic">{dict.about.titleAccent}</span>
          </>
        }
        description={dict.about.description}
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
              <p className="label-mono mb-6 text-signal">{dict.about.systemLog}</p>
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
