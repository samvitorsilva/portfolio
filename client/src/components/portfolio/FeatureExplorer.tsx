import { cn } from "@/lib/utils";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { AudioLines, Fingerprint, Mic2, PlayCircle, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Panel, SectionTitle } from "./Primitives";
import { AlbumArt, Equalizer } from "./VervfyMock";

const FEATURES = [
  {
    id: "playback",
    label: "Playback",
    icon: PlayCircle,
    title: "A player that isn't an afterthought",
    body: "Queue with an “up next” view, shuffle and repeat, a mini player, authenticated byte-range seeking, system media controls and a keyboard shortcut for everything.",
    points: ["Byte-range streaming", "Queue and mini player", "System media keys", "Full keyboard navigation"],
  },
  {
    id: "lyrics",
    label: "Lyrics",
    icon: Mic2,
    title: "Synced lyrics, from the file or the web",
    body: "Vervfy reads embedded ID3 lyrics first, plain and synced, then looks up the rest through LRCLIB. Fetched lyrics are cached in your browser for three days, never on your account.",
    points: ["Embedded ID3 lyrics", "LRCLIB fallback", "Browser-only cache", "Custom lyrics saved to your account"],
  },
  {
    id: "visualizer",
    label: "Visualizer",
    icon: AudioLines,
    title: "Your music, drawn in real time",
    body: "A Web Audio API visualizer that reacts to whatever is playing.",
    points: ["Web Audio API", "Real-time frequency data"],
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: ShieldCheck,
    title: "Every library is isolated and locked",
    body: "Vervfy has its own auth: registration, bcrypt-hashed passwords, session auth, CSRF protection and rate limiting. Each account gets a fully separate library.",
    points: ["bcrypt and sessions", "CSRF protection", "Rate limiting", "Separate libraries per account"],
  },
];

function Preview({ id }: { id: string }) {
  const reduce = useReducedMotion();
  if (id === "playback")
    return (
      <div className="flex h-full flex-col justify-end gap-2 p-6">
        <p className="mb-2 text-sm text-muted-foreground">Up next</p>
        {["Ion Rain", "Signal Lost", "Deep Blue"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.25 }}
            className="flex items-center gap-3 rounded-xl border border-white/[0.06] p-3"
          >
            <span className="w-4 text-[13px] text-muted-foreground">{i + 1}</span>
            <AlbumArt hue={200 + i * 20} className="h-10 w-10 rounded-lg" spinning={false} />
            <div>
              <p className="text-sm text-white">{t}</p>
              <p className="text-[13px] text-muted-foreground">0{i + 2}:14</p>
            </div>
            {i === 0 && <Equalizer bars={5} className="ml-auto" playing={!reduce} />}
          </motion.div>
        ))}
      </div>
    );
  if (id === "lyrics")
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6 text-center">
        {["city lights are calling me home", "headlights carving the dark", "and the road is mine tonight"].map((l, i) => (
          <motion.p
            key={l}
            initial={{ opacity: 0 }}
            animate={{ opacity: i === 1 ? 1 : 0.3 }}
            transition={{ delay: i * 0.08, duration: 0.25 }}
            className={cn(i === 1 ? "text-2xl font-medium text-white" : "text-lg text-white")}
          >
            {l}
          </motion.p>
        ))}
        <div className="mx-auto mt-4 flex items-center gap-2 text-[13px] text-muted-foreground">
          <Fingerprint className="h-3.5 w-3.5" /> synced · ID3 USLT
        </div>
      </div>
    );
  if (id === "visualizer")
    return (
      <div className="flex h-full items-end justify-center gap-4 p-6">
        <AlbumArt hue={210} className="h-36 w-36 rounded-2xl" />
        <div className="flex h-full items-end gap-1">
          {Array.from({ length: 22 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-1.5 rounded-full bg-signal/80"
              animate={reduce ? { height: 40 } : { height: [12, 40 + ((i * 53) % 90), 20, 70, 12] }}
              transition={{ duration: 1.1 + (i % 4) * 0.2, repeat: Infinity, delay: i * 0.03 }}
              style={{ height: 40 }}
            />
          ))}
        </div>
      </div>
    );
  return (
    <div className="grid h-full place-items-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[260px] rounded-2xl border border-white/10 bg-ink p-5"
      >
        <ShieldCheck className="h-6 w-6 text-signal" />
        <p className="mt-3 text-lg font-medium text-white">Library unlocked</p>
        <p className="mt-1 text-[13px] text-muted-foreground">Session verified · CSRF token · bcrypt</p>
      </motion.div>
    </div>
  );
}

export function FeatureExplorer() {
  const [active, setActive] = useState(FEATURES[0].id);
  const feature = FEATURES.find((f) => f.id === active)!;

  return (
    <section className="container relative z-10 py-24 md:py-32">
      <SectionTitle id="explore" title="Inside Vervfy">
        <p>Four systems working together. Pick one.</p>
      </SectionTitle>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <LayoutGroup id="features">
          <div className="flex gap-2 overflow-x-auto lg:flex-col" role="tablist" aria-label="Vervfy features">
            {FEATURES.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={active === f.id}
                onClick={() => setActive(f.id)}
                className={cn(
                  "feature-tab relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-colors duration-200",
                  active === f.id ? "feature-tab-active text-white" : "text-white/60 hover:text-white"
                )}
              >
                {active === f.id && (
                  <motion.span
                    layoutId="feature-pill"
                    className="absolute inset-0 rounded-xl border border-signal/35 bg-signal/[0.08] shadow-[0_0_24px_rgba(92,200,255,0.12)]"
                    transition={{ type: "spring", bounce: 0.15, visualDuration: 0.3 }}
                  />
                )}
                <f.icon className={cn("relative h-4 w-4", active === f.id && "text-signal")} />
                <span className="relative font-medium">{f.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <Panel className="feature-panel grid overflow-hidden md:grid-cols-[1fr_1.1fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col p-7 sm:p-9"
            >
              <h3 className="text-2xl font-semibold leading-tight text-white">{feature.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">{feature.body}</p>
              <ul className="mt-6 space-y-2">
                {feature.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-white/70">
                    <span className="h-1 w-1 rounded-full bg-signal" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="relative min-h-[320px] border-t border-white/[0.06] bg-ink/60 md:border-l md:border-t-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Preview id={feature.id} />
              </motion.div>
            </AnimatePresence>
          </div>
        </Panel>
      </div>
    </section>
  );
}
