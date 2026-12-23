import { cn } from "@/lib/utils";
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import {
  AudioLines,
  Check,
  Fingerprint,
  Heart,
  Lock,
  Mail,
  Mic2,
  Pause,
  Play,
  PlayCircle,
  Repeat,
  ShieldCheck,
  Shuffle,
  SkipBack,
  SkipForward,
  User,
  Volume2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { GlowCard, SectionHeading } from "./Primitives";
import { AlbumArt, Equalizer } from "./VervfyMock";
import { useLanguage } from "@/i18n/LanguageContext";

/*
 * Security/architecture copy audited against the Vervfy production codebase
 * (github.com/samvitorsilva/Vervfy):
 * - Passwords: bcrypt.hashpw(..., gensalt(rounds=12)) in auth.py
 * - Sessions: signed cookie + Postgres AuthSession allowlist (revocable, logout deletes row)
 * - CSRF: session token verified via verify_csrf (form) / verify_api_csrf (X-CSRF-Token header)
 * - Rate limiting: Redis-backed limits in auth.py (vervfy:ratelimit:*) + connect gateway
 * - Isolation: per-user tenant ownership (user_id on tracks/playlists/favorites, FK tenant integrity)
 * - Streaming: authenticated GET /api/tracks/{id}/stream with HTTP Range -> 206 Partial Content
 * - Storage: songs in private Backblaze B2 (B2-first signed leases, Supabase fallback); user-uploaded artist photos in Supabase Storage via storage_lifecycle
 * - Lyrics: embedded ID3 USLT first, LRCLIB fallback cached in browser only (3 days)
 * - Media Session API: implemented in web/src/lib/playback-controller.ts
 */

const FEATURE_META = [
  { id: "playback", icon: PlayCircle },
  { id: "lyrics", icon: Mic2 },
  { id: "visualizer", icon: AudioLines },
  { id: "accounts", icon: ShieldCheck },
] as const;

type FeatureId = (typeof FEATURE_META)[number]["id"];

/* ---------------- Playback demo: a working mini player ---------------- */

const DEMO_QUEUE = [
  { title: "Which One", artist: "JYT", dur: 188, hue: 205 },
  { title: "Means I Care", artist: "Tate McRae", dur: 212, hue: 225 },
  { title: "No Pressure", artist: "JYT", dur: 189, hue: 190 },
  { title: "Interstellar Drift", artist: "Novae Ensemble", dur: 204, hue: 260 },
];

function fmt(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function PlaybackDemo() {
  const { dict } = useLanguage();
  const pb = dict.features.playback;
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [position, setPosition] = useState(42);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [liked, setLiked] = useState(false);
  const [volume, setVolume] = useState(70);
  const track = DEMO_QUEUE[index];

  const advance = (dir: 1 | -1) => {
    setIndex((i) => {
      if (dir === 1 && shuffle) {
        let n = i;
        while (n === i && DEMO_QUEUE.length > 1) n = Math.floor(Math.random() * DEMO_QUEUE.length);
        return n;
      }
      return (i + dir + DEMO_QUEUE.length) % DEMO_QUEUE.length;
    });
    setPosition(0);
  };

  useEffect(() => {
    if (!playing || reduce) return;
    const id = setInterval(() => {
      setPosition((p) => {
        if (p + 0.25 >= track.dur) {
          if (repeat) return 0;
          advance(1);
          return 0;
        }
        return p + 0.25;
      });
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, reduce, index, track.dur, repeat, shuffle]);

  const pct = Math.min(100, (position / track.dur) * 100);
  const upNext = DEMO_QUEUE[(index + 1) % DEMO_QUEUE.length];

  return (
    <div className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <AlbumArt hue={track.hue} spinning={playing && !reduce} className="h-14 w-14 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.title + index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <p className="truncate font-display text-lg font-semibold leading-tight text-white">{track.title}</p>
              <p className="truncate text-xs text-muted-foreground">{track.artist}</p>
            </motion.div>
          </AnimatePresence>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            GET /api/tracks/…/stream · <span className="text-signal">206 Partial</span>
          </p>
        </div>
        {playing && <Equalizer bars={5} playing={!reduce} className="shrink-0" />}
      </div>

      <div>
        <input
          type="range"
          min={0}
          max={track.dur}
          step={0.1}
          value={position}
          aria-label={pb.seek}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="slider w-full"
          style={{ ["--fill" as string]: `${pct}%` }}
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
          <span>{fmt(position)}</span>
          <span>{fmt(track.dur)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-white/60">
        <button
          onClick={() => setShuffle((s) => !s)}
          aria-label={pb.shuffle}
          aria-pressed={shuffle}
          className={cn("rounded-full p-1.5 transition-colors hover:text-white", shuffle && "text-signal")}
        >
          <Shuffle className="h-4 w-4" />
        </button>
        <button onClick={() => advance(-1)} aria-label={pb.previous} className="rounded-full p-1.5 transition-colors hover:text-white">
          <SkipBack className="h-5 w-5" />
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? pb.pause : pb.play}
          className="grid h-11 w-11 place-items-center rounded-full bg-signal text-black shadow-[0_0_28px_rgba(92,200,255,0.55)] transition-transform hover:scale-105"
        >
          {playing ? <Pause className="h-5 w-5 fill-black" /> : <Play className="ml-0.5 h-5 w-5 fill-black" />}
        </button>
        <button onClick={() => advance(1)} aria-label={pb.next} className="rounded-full p-1.5 transition-colors hover:text-white">
          <SkipForward className="h-5 w-5" />
        </button>
        <button
          onClick={() => setRepeat((r) => !r)}
          aria-label={pb.repeat}
          aria-pressed={repeat}
          className={cn("rounded-full p-1.5 transition-colors hover:text-white", repeat && "text-signal")}
        >
          <Repeat className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setLiked((l) => !l)}
          aria-label={pb.like}
          aria-pressed={liked}
          className="shrink-0 rounded-full p-1.5 transition-transform hover:scale-110"
        >
          <Heart className={cn("h-4 w-4 transition-colors", liked ? "fill-signal text-signal" : "text-white/50")} />
        </button>
        <div className="flex min-w-0 flex-1 items-center gap-2 text-white/50">
          <Volume2 className="h-4 w-4 shrink-0" />
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            aria-label={pb.volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="slider w-full max-w-[110px]"
            style={{ ["--fill" as string]: `${volume}%` }}
          />
          <span className="font-mono text-[10px]">{volume}%</span>
        </div>
        <p className="truncate font-mono text-[10px] text-muted-foreground">
          {pb.upNext} · <span className="text-white/80">{upNext.title}</span>
        </p>
      </div>
      <style>{`
        .slider { -webkit-appearance: none; appearance: none; height: 4px; border-radius: 999px; outline: none;
          background: linear-gradient(to right, #5cc8ff var(--fill, 0%), rgba(255,255,255,0.12) var(--fill, 0%)); cursor: pointer; }
        .slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%;
          background: #fff; border: 2px solid #5cc8ff; box-shadow: 0 0 10px rgba(92,200,255,0.7); cursor: pointer; }
        .slider::-moz-range-thumb { width: 12px; height: 12px; border-radius: 50%; background: #fff; border: 2px solid #5cc8ff; cursor: pointer; }
      `}</style>
    </div>
  );
}

/* ---------------- Lyrics demo: synced, click a line to seek ---------------- */

const LYRIC_LINES = [
  { t: 0, text: "city lights are calling me home" },
  { t: 4, text: "headlights carving the dark" },
  { t: 8, text: "and the road is mine tonight" },
  { t: 12, text: "turn it up until the speakers glow" },
  { t: 16, text: "we were never lost, just driving slow" },
];

function LyricsDemo() {
  const { dict } = useLanguage();
  const ly = dict.features.lyrics;
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const raf = useRef<number>(0);
  const last = useRef<number>(0);

  useEffect(() => {
    if (!playing) return;
    last.current = performance.now();
    const tick = (now: number) => {
      const dt = (now - last.current) / 1000;
      last.current = now;
      setPos((p) => (p + dt >= 22 ? 0 : p + dt));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing]);

  const active = useMemo(() => {
    let a = 0;
    LYRIC_LINES.forEach((l, i) => {
      if (pos >= l.t) a = i;
    });
    return a;
  }, [pos]);

  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex items-center justify-between">
        <p className="label-mono text-signal">{ly.heading}</p>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? ly.pauseDemo : ly.playDemo}
          className="grid h-8 w-8 place-items-center rounded-full border border-signal/30 bg-signal/10 text-signal transition-colors hover:bg-signal/20"
        >
          {playing ? <Pause className="h-3.5 w-3.5 fill-signal" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-signal" />}
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2 text-left">
        {LYRIC_LINES.map((line, i) => (
          <motion.button
            key={line.t}
            onClick={() => {
              setPos(line.t);
              setPlaying(true);
            }}
            animate={{
              opacity: i === active ? 1 : 0.32,
              scale: i === active ? 1 : 0.97,
              filter: i === active ? "blur(0px)" : "blur(0.6px)",
            }}
            transition={{ duration: 0.45 }}
            className={cn(
              "origin-left text-left font-display leading-snug transition-colors",
              i === active ? "text-2xl font-semibold text-white sm:text-[1.7rem]" : "text-base text-white hover:text-white/70 sm:text-lg",
            )}
          >
            {line.text}
          </motion.button>
        ))}
      </div>
      <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
        <Fingerprint className="h-3 w-3 text-signal" /> {ly.footer}
      </div>
    </div>
  );
}

/* ---------------- Visualizer demo: live analyser bars ---------------- */

function VisualizerDemo() {
  const { dict } = useLanguage();
  const vz = dict.features.visualizer;
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const musicRef = useRef<{ timer: ReturnType<typeof setInterval>; nodes: AudioNode[] } | null>(null);
  const [on, setOn] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const g = canvas.getContext("2d");
    if (!g) return;
    let raf = 0;
    const draw = () => {
      const { width: W, height: H } = canvas;
      g.clearRect(0, 0, W, H);
      const bars = 36;
      const bw = W / bars;
      const data = analyserRef.current ? new Uint8Array(analyserRef.current.frequencyBinCount) : null;
      if (data && analyserRef.current) analyserRef.current.getByteFrequencyData(data);
      const t = performance.now() / 1000;
      for (let i = 0; i < bars; i++) {
        let v: number;
        if (data) {
          const raw = data[Math.floor((i / bars) * data.length * 0.72)] / 255;
          v = Math.min(1, Math.pow(raw, 0.55) * 1.25);
        } else if (reduce) {
          v = 0.35;
        } else {
          v = 0.3 + 0.5 * Math.abs(Math.sin(t * 1.7 + i * 0.55) * Math.cos(t * 0.9 + i * 0.21));
        }
        const h = Math.max(4, v * (H - 8));
        const grad = g.createLinearGradient(0, H, 0, H - h);
        grad.addColorStop(0, "rgba(37,99,235,0.25)");
        grad.addColorStop(0.6, "#3b82f6");
        grad.addColorStop(1, "#5cc8ff");
        g.fillStyle = grad;
        g.beginPath();
        g.roundRect(i * bw + bw * 0.22, H - h, bw * 0.56, h, 3);
        g.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const stopMusic = () => {
    if (musicRef.current) {
      clearInterval(musicRef.current.timer);
      for (const n of musicRef.current.nodes) {
        try {
          n.disconnect();
        } catch {
          /* already disconnected */
        }
      }
      musicRef.current = null;
    }
    analyserRef.current = null;
  };

  useEffect(() => stopMusic, []);

  const toggle = async () => {
    if (on) {
      stopMusic();
      setOn(false);
      return;
    }
    try {
      if (!ctxRef.current) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctxRef.current = new AC();
      }
      const ctx = ctxRef.current;
      await ctx.resume();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      const gain = ctx.createGain();
      gain.gain.value = 0.16;
      gain.connect(analyser);
      analyser.connect(ctx.destination);
      analyserRef.current = analyser;

      // Broadband layer: looped noise through a sweeping low-pass filter gives
      // every frequency bin energy, so the whole spectrum dances — not just
      // the few bins a pure tone would light up.
      const noiseLen = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
      const noiseData = noiseBuf.getChannelData(0);
      for (let i = 0; i < noiseLen; i++) noiseData[i] = Math.random() * 2 - 1;
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "lowpass";
      noiseFilter.frequency.value = 3800;
      noiseFilter.Q.value = 2.5;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.32;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.6;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 2600;
      lfo.connect(lfoGain);
      lfoGain.connect(noiseFilter.frequency);
      noiseSrc.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(gain);
      noiseSrc.start();
      lfo.start();

      // Synthesized bass/arpeggio loop routed through the same analyser, so
      // the bars react to real audio with no CORS/autoplay surprises.
      const notes = [110, 164.81, 220, 261.63, 329.63, 261.63, 220, 164.81];
      let step = 0;
      const playStep = () => {
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = step % 2 === 0 ? "triangle" : "sine";
        osc.frequency.value = notes[step % notes.length] * (step % 8 >= 6 ? 2 : 1);
        noteGain.gain.setValueAtTime(0.9, t);
        noteGain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        osc.connect(noteGain);
        noteGain.connect(gain);
        osc.start(t);
        osc.stop(t + 0.35);
        step += 1;
      };
      playStep();
      const timer = setInterval(playStep, 240);
      musicRef.current = { timer, nodes: [noiseSrc, lfo, noiseGain, gain] };
      setFallback(false);
      setOn(true);
    } catch {
      // Web Audio unavailable/blocked: fall back to the simulated spectrum.
      setFallback(true);
      stopMusic();
      setOn(true);
    }
  };

  return (
    <div className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="label-mono text-signal">{vz.label}</p>
        <button
          onClick={toggle}
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
            on ? "bg-signal/15 text-signal ring-1 ring-signal/40" : "bg-signal text-black hover:bg-white",
          )}
        >
          {on ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />}
          {on ? vz.stopSound : vz.playSound}
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-end justify-center gap-3 pt-4">
        <AlbumArt hue={210} spinning={on && !reduce} className="hidden h-16 w-16 shrink-0 rounded-xl min-[420px]:block sm:h-24 sm:w-24" />
        <canvas ref={canvasRef} width={560} height={220} className="h-full max-h-[220px] w-full min-w-0 flex-1" aria-label={vz.canvasLabel} />
      </div>
      <p className="mt-3 font-mono text-[10px] text-muted-foreground">
        {fallback
          ? vz.fallback
          : on
            ? vz.playing
            : vz.idle}
      </p>
    </div>
  );
}

/* ---------------- Accounts demo: sign in, see isolation ---------------- */

type AuthStage = "form" | "checking" | "done";

function AccountsDemo() {
  const { dict } = useLanguage();
  const ac = dict.features.accounts;
  const [stage, setStage] = useState<AuthStage>("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Tapping Sign in with blank fields uses the demo defaults below, so the
    // button always responds on touch — no silent dead-end on mobile.
    const effectiveName = name.trim() || "Sam Silva";
    const effectiveEmail = email.trim() || "you@example.com";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(effectiveEmail)) {
      setError(ac.errorInvalidEmail);
      return;
    }
    setError("");
    setName(effectiveName);
    setEmail(effectiveEmail);
    setStage("checking");
    timer.current = setTimeout(() => setStage("done"), 1100);
  };

  const reset = () => {
    setStage("form");
    setName("");
    setEmail("");
    setError("");
  };

  return (
    <div className="grid h-full place-items-center p-6">
      <AnimatePresence mode="wait">
        {stage !== "done" ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            onSubmit={submit}
            noValidate
            className="w-full max-w-[300px] rounded-2xl border border-signal/20 bg-black/50 p-5 backdrop-blur"
          >
            <ShieldCheck className="h-6 w-6 text-signal" />
            <p className="mt-3 font-display text-lg font-semibold text-white">{ac.heading}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              {ac.sub}
            </p>
            <label className="mt-4 block">
              <span className="label-mono">{ac.nameLabel}</span>
              <span className="mt-1.5 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                <User className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sam Silva"
                  autoComplete="name"
                  className="w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/30 sm:text-sm"
                />
              </span>
            </label>
            <label className="mt-3 block">
              <span className="label-mono">{ac.emailLabel}</span>
              <span className="mt-1.5 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/30 sm:text-sm"
                />
              </span>
            </label>
            {error && (
              <p role="alert" className="mt-3 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-[12px] leading-snug text-red-200">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={stage === "checking"}
              className="mt-4 flex min-h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-signal px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-white active:scale-[0.98] disabled:opacity-60"
            >
              {stage === "checking" ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    className="h-3.5 w-3.5 rounded-full border-2 border-black/30 border-t-black"
                  />
                  {ac.checking}
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" /> {ac.signIn}
                </>
              )}
            </button>
            <p className="mt-3 text-center font-mono text-[9px] leading-relaxed text-muted-foreground">
              bcrypt · revocable session · CSRF token
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="w-full max-w-[320px] rounded-2xl border border-signal/20 bg-black/50 p-5 backdrop-blur"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-signal/15 text-signal">
                <Check className="h-3.5 w-3.5" />
              </span>
              <p className="font-display text-lg font-semibold text-white">{ac.unlocked}</p>
            </div>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              {ac.signedInAs} {name.trim()} · session ✓ · csrf ✓ · bcrypt ✓
            </p>
            <div className="mt-4 space-y-1.5">
              {[
                { label: ac.yourTracks, on: true },
                { label: ac.yourPlaylists, on: true },
                { label: ac.othersLibrary, on: false },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 text-[12px]">
                  <span className="text-white/80">{r.label}</span>
                  <span className={cn("font-mono text-[10px]", r.on ? "text-signal" : "text-red-300")}>{r.on ? ac.access : ac.blocked}</span>
                </div>
              ))}
            </div>
            <button
              onClick={reset}
              className="mt-4 min-h-11 w-full touch-manipulation rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white/80 transition-colors hover:border-signal/40 hover:text-white active:scale-[0.98]"
            >
              {ac.signOut}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Preview({ id }: { id: FeatureId }) {
  if (id === "playback") return <PlaybackDemo />;
  if (id === "lyrics") return <LyricsDemo />;
  if (id === "visualizer") return <VisualizerDemo />;
  return <AccountsDemo />;
}

// Pin only where the whole panel fits on screen; elsewhere the tabs stay click-only.
const PIN_QUERY = "(min-width: 1024px) and (min-height: 800px)";

function usePinned() {
  const reduce = useReducedMotion();
  const [fits, setFits] = useState(() => window.matchMedia(PIN_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const update = () => setFits(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fits && !reduce;
}

export function FeatureExplorer() {
  const { dict } = useLanguage();
  const FEATURES = FEATURE_META.map((m, i) => ({ ...m, ...dict.features.items[i] }));
  const [active, setActive] = useState<FeatureId>(FEATURE_META[0].id);
  const feature = FEATURES.find((f) => f.id === active)!;

  const pinned = usePinned();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return;
    const i = Math.min(FEATURE_META.length - 1, Math.floor(p * FEATURE_META.length));
    setActive(FEATURE_META[i].id);
  });

  // While pinned, a click moves the page to that tab's stretch of scroll so both stay in sync.
  const select = (id: FeatureId, i: number) => {
    setActive(id);
    const el = trackRef.current;
    if (!pinned || !el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / FEATURE_META.length) * distance, behavior: "instant" });
  };

  return (
    <section className="container relative z-10 py-20 sm:py-28 md:py-36">
      <div ref={trackRef} id={pinned ? "explore" : undefined} className={cn(pinned && "h-[340vh]")}>
      <div className={cn(pinned && "sticky top-0 flex h-screen flex-col justify-center pt-20")}>
      <SectionHeading
        id={pinned ? undefined : "explore"}
        index="04"
        eyebrow={dict.features.eyebrow}
        title={<>{dict.features.titlePre} <span className="text-signal-gradient italic">{dict.features.titleAccent}</span></>}
        description={dict.features.description}
      />

      <div className="grid gap-8 md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="hidden md:block" />
        <div className="grid min-w-0 gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <LayoutGroup id="features">
            <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col" role="tablist" aria-label="Vervfy features">
              {FEATURES.map((f, i) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active === f.id}
                  onClick={() => select(f.id, i)}
                  className="relative flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-xl px-3 py-3.5 text-center text-sm lg:justify-start lg:gap-3 lg:px-4 lg:text-left"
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
                <p className="mt-auto pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="hidden md:inline">{dict.features.tryRight}</span>
                  <span className="md:hidden">{dict.features.tryBelow}</span>
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="relative min-h-[340px] overflow-hidden border-t border-white/5 bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.25),transparent_70%)] sm:min-h-[360px] md:border-l md:border-t-0">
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
      </div>
      </div>
    </section>
  );
}
