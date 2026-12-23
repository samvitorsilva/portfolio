import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Heart, ListMusic, Mic2, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const QUEUE = [
  { title: "Which One", artist: "JYT", len: "3:08", hue: 205 },
  { title: "Means I Care", artist: "Tate McRae", len: "3:32", hue: 225 },
  { title: "No Pressure", artist: "JYT", len: "3:09", hue: 190 },
  { title: "Means I Care", artist: "Tate McRae", len: "3:32", hue: 240 },
];

const BARS = 48;
const BARSET = Array.from({ length: BARS }, (_, i) => 0.25 + Math.abs(Math.sin(i * 1.7)) * 0.5 + Math.abs(Math.cos(i * 0.43)) * 0.25);

/** Small equalizer of animated bars. */
export function Equalizer({ bars = 18, className, playing = true }: { bars?: number; className?: string; playing?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("flex items-end gap-[3px]", className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-signal/40 to-signal"
          animate={
            playing && !reduce
              ? { scaleY: [0.25, 0.6 + ((i * 37) % 40) / 100, 0.3, 0.9 - ((i * 13) % 50) / 100, 0.35] }
              : { scaleY: 0.4 }
          }
          transition={{ duration: 0.9 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut", delay: i * 0.04 }}
          style={{ height: 28, originY: 1 }}
        />
      ))}
    </div>
  );
}

/** CSS "album art" — a glowing vinyl over a navy gradient. */
export function AlbumArt({ hue, className, spinning = true }: { hue: number; className?: string; spinning?: boolean }) {
  return (
    <div
      className={cn("relative aspect-square overflow-hidden rounded-2xl", className)}
      style={{
        background: `radial-gradient(circle at 30% 25%, hsl(${hue} 90% 70% / 0.9), hsl(${hue + 20} 80% 40% / 0.6) 35%, #050913 75%)`,
      }}
    >
      <motion.div
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "repeating-radial-gradient(circle, #060a14 0 2px, #0c1426 2px 3px), radial-gradient(circle, #0b1222, #03050a)",
          boxShadow: "0 0 0 1px rgba(92,200,255,0.15), 0 20px 60px rgba(0,0,0,0.6)",
        }}
        animate={spinning ? { rotate: 360 } : undefined}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: `radial-gradient(circle at 35% 35%, hsl(${hue} 95% 75%), hsl(${hue + 25} 85% 45%))` }}
        >
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" />
        </div>
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.12)_50%,transparent_70%)]" />
    </div>
  );
}

/** Real Vervfy product capture supplied by Sam, framed as a living product surface. */
export function VervfyScreenshot({
  className,
  src = "/vervfy-real-screenshot.jpg",
  alt,
  eager = false,
}: {
  className?: string;
  src?: string;
  alt?: string;
  eager?: boolean;
}) {
  const { dict } = useLanguage();
  return (
    <div className={cn("overflow-hidden bg-black", className)}>
      <img
        src={src}
        alt={alt ?? dict.mock.screenshotAlt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Full Vervfy player UI, self-animating (no audio). */
export function VervfyPlayerMock({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { dict } = useLanguage();
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(true);
  const [progress, setProgress] = useState(38);
  const current = QUEUE[track];
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing || reduce) return;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setTrack((t) => (t + 1) % QUEUE.length);
          return 0;
        }
        return p + 0.35;
      });
    }, 120);
    return () => clearInterval(id);
  }, [playing, reduce]);

  const next = () => {
    setTrack((t) => (t + 1) % QUEUE.length);
    setProgress(0);
  };

  return (
    <div className={cn("flex h-full flex-col gap-4 p-4 sm:p-5", className)}>
      {/* window header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/5 bg-black/40 px-3 py-1 font-mono text-[10px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_8px_#5cc8ff]" />
          vervfy.com
        </div>
        <span className="font-display text-[13px] font-semibold tracking-tight text-white">
          vervfy<span className="text-signal">.</span>
        </span>
      </div>

      <div className={cn("grid gap-4", compact ? "grid-cols-[110px_1fr]" : "grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]")}>
        <div className="relative">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={track}
              initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.94, rotate: 3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <AlbumArt hue={current.hue} spinning={playing} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <Mic2 className="h-3 w-3 text-signal" /> {dict.mock.syncedLyrics}
          </div>
          <div className="space-y-1.5 text-[11px] leading-tight">
            <p className="text-white/35">city lights are calling me home</p>
            <p className="font-medium text-white">{current.title === "Which One" ? "which one would you choose tonight" : "you know exactly what it means"}</p>
            <p className="text-white/35">{current.title === "Which One" ? "the answer is somewhere in the beat" : "let it play a little louder"}</p>
          </div>

          <div className="mt-auto pt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <p className="truncate font-display text-lg font-semibold text-white">{current.title}</p>
                <p className="truncate text-xs text-muted-foreground">{current.artist}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3">
              <div className="relative h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-500 to-signal shadow-[0_0_10px_#5cc8ff]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[9px] text-muted-foreground">
                <span>{format(progress, current.len)}</span>
                <span>{current.len}</span>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-white/60">
              <Shuffle className="h-3.5 w-3.5" />
              <button aria-label={dict.mock.previous} onClick={() => { setTrack((t) => (t - 1 + QUEUE.length) % QUEUE.length); setProgress(0); }}>
                <SkipBack className="h-4 w-4 hover:text-white" />
              </button>
              <button
                aria-label={playing ? dict.mock.pause : dict.mock.play}
                onClick={() => setPlaying((p) => !p)}
                className="grid h-9 w-9 place-items-center rounded-full bg-signal text-black shadow-[0_0_24px_rgba(92,200,255,0.55)] transition-transform hover:scale-105"
              >
                {playing ? <Pause className="h-4 w-4 fill-black" /> : <Play className="ml-0.5 h-4 w-4 fill-black" />}
              </button>
              <button aria-label={dict.mock.next} onClick={next}>
                <SkipForward className="h-4 w-4 hover:text-white" />
              </button>
              <Repeat className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl border border-white/5 bg-black/30 p-3">
          <div className="flex min-w-0 items-center gap-3">
            <ListMusic className="h-4 w-4 shrink-0 text-signal" />
            <div className="min-w-0 flex-1">
              <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{dict.mock.visualizer}</p>
              <svg viewBox={`0 0 ${BARS * 4} 30`} preserveAspectRatio="none" className="h-8 w-full">
                <defs>
                  <linearGradient id="viz" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#2563eb" stopOpacity="0.3" />
                    <stop offset="1" stopColor="#5cc8ff" />
                  </linearGradient>
                </defs>
                {BARSET.map((h, i) => (
                  <rect
                    key={i}
                    x={i * 4 + 0.5}
                    width={3}
                    rx={1.2}
                    fill="url(#viz)"
                    style={{
                      y: 30 - h * 30,
                      height: h * 30,
                      transformOrigin: "bottom",
                      transformBox: "fill-box",
                      animation: reduce || !playing ? undefined : `viz ${0.6 + (i % 7) * 0.09}s ease-in-out ${i * 0.02}s infinite alternate`,
                    }}
                  />
                ))}
              </svg>
            </div>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <button aria-label={dict.mock.like} onClick={() => setLiked((l) => !l)}>
              <Heart className={cn("h-4 w-4 transition-colors", liked ? "fill-signal text-signal" : "text-white/50")} />
            </button>
            <div className="flex items-center gap-2 text-white/50">
              <Volume2 className="h-4 w-4" />
              <div className="h-1 w-16 rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-white/40" />
              </div>
            </div>
            <Equalizer bars={6} playing={playing} />
          </div>
        </div>
      )}
      <style>{`@keyframes viz { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }`}</style>
    </div>
  );
}

function format(pct: number, len: string) {
  const [m, s] = len.split(":").map(Number);
  const total = m * 60 + s;
  const t = Math.round((pct / 100) * total);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
