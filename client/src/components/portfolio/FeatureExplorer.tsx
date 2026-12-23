import { cn } from "@/lib/utils";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { AudioLines, Fingerprint, Mic2, PlayCircle, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { GlowCard, SectionHeading } from "./Primitives";
import { AlbumArt, Equalizer } from "./VervfyMock";

const FEATURES = [
  {
    id: "playback",
    label: "Playback",
    icon: PlayCircle,
    title: "A player that isn't an afterthought",
    body: "Queue with “up next”, shuffle and repeat, a mini player, authenticated byte-range seeking, system media controls and a keyboard shortcut for everything.",
    points: ["Byte-range streaming", "Queue & mini player", "System media keys", "Full keyboard nav"],
  },
  {
    id: "lyrics",
    label: "Lyrics",
    icon: Mic2,
    title: "Synced lyrics, from the file or the web",
    body: "Vervfy reads embedded ID3 lyrics first — plain and synced — then looks up the rest through LRCLIB. Fetched lyrics stay in your browser for three days, never on your account.",
    points: ["Embedded ID3", "LRCLIB fallback", "Browser-only cache", "Custom lyrics saved to you"],
  },
  {
    id: "visualizer",
    label: "Visualizer",
    icon: AudioLines,
    title: "Your music, drawn in light",
    body: "A Web Audio API visualizer that reacts to whatever's playing, sitting behind the artwork like an equalizer carved into glass.",
    points: ["Web Audio API", "Real-time spectrum", "Artwork backdrop"],
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: ShieldCheck,
    title: "Your library, isolated and locked",
    body: "Its own auth: registration, bcrypt-hashed passwords, session auth, CSRF protection and rate limiting. Every account gets a fully separate library.",
    points: ["bcrypt + sessions", "CSRF protection", "Rate limiting", "Isolated libraries"],
  },
];

function Preview({ id }: { id: string }) {
  const reduce = useReducedMotion();
  if (id === "playback")
    return (
      <div className="flex h-full flex-col justify-end gap-4 p-6">
        <p className="label-mono text-signal">up next</p>
        {["Which One · JYT", "Means I Care · Tate McRae", "No Pressure · JYT"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3"
          >
            <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
            <AlbumArt hue={200 + i * 20} className="h-10 w-10 rounded-lg" spinning={false} />
            <div className="min-w-0">
              <p className="truncate text-sm text-white">{t}</p>
              <p className="text-[11px] text-muted-foreground">0{i + 2}:14</p>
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
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: i === 1 ? 1 : 0.3, y: 0, filter: i === 1 ? "blur(0px)" : "blur(1.5px)" }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className={cn("font-display", i === 1 ? "text-2xl font-semibold text-white" : "text-lg text-white")}
          >
            {l}
          </motion.p>
        ))}
        <div className="mx-auto mt-4 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
          <Fingerprint className="h-3 w-3 text-signal" /> ID3 USLT · sync
        </div>
      </div>
    );
  if (id === "visualizer")
    return (
      <div className="flex h-full min-w-0 items-end justify-center gap-3 overflow-hidden p-4 sm:gap-4 sm:p-6">
        <div className="relative">
          <AlbumArt hue={210} className="h-16 w-16 shrink-0 rounded-xl min-[400px]:h-20 min-[400px]:w-20 sm:h-36 sm:w-36 sm:rounded-2xl" />
        </div>
        <div className="flex h-full min-w-0 items-end gap-[2px] min-[400px]:gap-[3px] sm:gap-[4px]">
          {Array.from({ length: 22 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-[3px] shrink-0 rounded-full bg-gradient-to-t from-blue-700/20 via-blue-500 to-signal shadow-[0_0_10px_rgba(92,200,255,0.4)]"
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
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-[260px] rounded-2xl border border-signal/20 bg-black/50 p-5 backdrop-blur"
      >
        <ShieldCheck className="h-6 w-6 text-signal" />
        <p className="mt-3 font-display text-lg font-semibold text-white">Library unlocked</p>
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">session ✓ · csrf ✓ · bcrypt ✓</p>
        <div className="mt-4 flex gap-1.5">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < 12 ? "bg-signal" : "bg-white/10")} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function FeatureExplorer() {
  const [active, setActive] = useState(FEATURES[0].id);
  const feature = FEATURES.find((f) => f.id === active)!;

  return (
    <section className="container relative z-10 py-20 sm:py-28 md:py-36">
      <SectionHeading
        id="explore"
        index="04"
        eyebrow="Inside Vervfy"
        title={<>What's <span className="text-signal-gradient italic">under the glass.</span></>}
        description="Four systems working together. Pick one to look inside."
      />

      <div className="grid gap-8 md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="hidden md:block" />
        <div className="grid min-w-0 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <LayoutGroup id="features">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {FEATURES.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  className="relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm"
                >
                  {active === f.id && (
                    <motion.span
                      layoutId="feature-pill"
                      className="absolute inset-0 rounded-xl border border-signal/30 bg-signal/[0.08] shadow-[0_0_30px_rgba(92,200,255,0.12)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <f.icon className={cn("relative h-4 w-4 transition-colors", active === f.id ? "text-signal" : "text-muted-foreground")} />
                  <span className={cn("relative font-medium transition-colors", active === f.id ? "text-white" : "text-muted-foreground")}>
                    {f.label}
                  </span>
                </button>
              ))}
            </div>
          </LayoutGroup>

          <GlowCard tilt={false} className="min-w-0" innerClassName="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col p-7 sm:p-9"
              >
                <span className="label-mono text-signal">{feature.label}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">{feature.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                <ul className="mt-6 grid gap-2">
                  {feature.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 font-mono text-[12px] text-white/70">
                      <span className="grid h-4 w-4 place-items-center rounded-sm border border-signal/30 text-[9px] text-signal">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="relative min-h-[300px] overflow-hidden border-t border-white/5 sm:min-h-[340px] bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.25),transparent_70%)] md:border-l md:border-t-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Preview id={feature.id} />
                </motion.div>
              </AnimatePresence>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
