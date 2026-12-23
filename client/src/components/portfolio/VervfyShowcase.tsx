import { motion } from "motion/react";
import { ArrowUpRight, Cloud, Database, Github, Layers, Server, Lock } from "lucide-react";
import { GlowCard, Reveal, TechPill } from "./Primitives";
import { VervfyScreenshot } from "./VervfyMock";

const STACK = ["Python", "FastAPI", "Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Backblaze B2", "Web Audio API", "SQLAlchemy", "Alembic"];


const ARCHITECTURE = [
  {
    icon: Layers,
    title: "Frontend & backend",
    body: "Next.js 16 / React 19 / TypeScript on the front, a Python FastAPI service behind it — REST endpoints for library, auth, lyrics and playback, with a Zustand store driving the player.",
  },
  {
    icon: Server,
    title: "Audio storage & streaming",
    body: "Song uploads go to a private Backblaze B2 bucket; user-uploaded artist photos stay in Supabase Storage. Playback uses signed, authenticated leases with HTTP byte-range support (206 Partial Content), so seeking works and files are never public.",
  },
  {
    icon: Database,
    title: "Database & authentication",
    body: "PostgreSQL (via Supabase) with Alembic migrations. bcrypt password hashing, revocable signed sessions, CSRF tokens on mutating routes, and Redis-backed rate limiting. Every library row is tenant-owned — accounts can't see each other's data.",
  },
  {
    icon: Cloud,
    title: "Deployment",
    body: "Render hosts both services — the Next.js frontend and the FastAPI backend — with Redis for rate limits and short-lived tokens, HTTPS-only cookies in production, and GitHub Actions CI running the backend test suite on every push.",
  },
];

const HIGHLIGHTS = [
  { k: "15+", v: "audio formats" },
  { k: "4", v: "languages in UI" },
  { k: "∞", v: "your own library" },
];

export function VervfyShowcase() {
  return (
    <section className="container relative z-10 py-20 sm:py-28 md:py-36">
      <div id="vervfy" className="grid scroll-mt-28 items-center gap-10 sm:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="label-mono text-signal">02 / Featured</span>
              <span className="h-px flex-1 bg-gradient-to-r from-signal/40 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-5xl font-semibold leading-none tracking-tight text-white sm:text-7xl md:text-8xl">
              Vervfy<span className="text-signal">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
              Your personal music player for the web. Upload your own tracks — whole folders if you
              like — and stream them back through a player with synced lyrics, a live visualizer, and
              a library that's actually yours.
            </p>
          </Reveal>


          <Reveal delay={0.2}>
            <p className="mt-6 flex max-w-lg items-start gap-2.5 text-sm leading-relaxed text-white/60">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              <span>
                <span className="font-medium text-white/85">Live in production at vervfy.com</span> — with
                registration, per-account libraries and authenticated streaming running today, not just in a demo.
              </span>
            </p>
          </Reveal>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-3 sm:gap-4">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.v} delay={0.15 + i * 0.06}>
                <p className="font-display text-2xl font-semibold text-white sm:text-4xl">{h.k}</p>
                <p className="label-mono mt-1">{h.v}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-2">
              {STACK.map((s) => (
                <TechPill key={s}>{s}</TechPill>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://vervfy.com"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-signal hover:shadow-[0_0_40px_rgba(92,200,255,0.45)]"
              >
                Open vervfy.com
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="https://github.com/samvitorsilva/Vervfy"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm text-white transition-colors hover:border-signal/40 hover:bg-signal/[0.06]"
              >
                <Github className="h-4 w-4" /> Source
              </a>
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, rotate: 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute -inset-16 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.25),transparent)] blur-3xl" />
          <div className="grid gap-5">
            <GlowCard radius={26} tilt={false} innerClassName="bg-[linear-gradient(160deg,rgba(11,18,34,0.95),rgba(3,5,10,0.98))]">
              <VervfyScreenshot />
            </GlowCard>
            <GlowCard radius={22} tilt={false} innerClassName="bg-[linear-gradient(160deg,rgba(11,18,34,0.95),rgba(3,5,10,0.98))]">
              <VervfyScreenshot
                src="/vervfy-artist-library.jpg"
                alt="Vervfy artist library page for AJ Vitanzza with albums, songs, and artist controls"
              />
            </GlowCard>
          </div>
          {/* floating backend chip */}
          <motion.div
            className="absolute -bottom-8 -right-4 hidden rounded-2xl border border-signal/20 bg-black/85 p-4 font-mono text-[11px] backdrop-blur-md sm:block lg:-right-10"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-muted-foreground">GET <span className="text-signal">/api/stream</span></p>
            <p className="mt-1 text-white/60">206 Partial · byte-range</p>
          </motion.div>
        </motion.div>

      <Reveal delay={0.1}>
        <div className="mt-16 sm:mt-20">
          <div className="mb-6 flex items-center gap-4">
            <span className="label-mono text-signal">How it's built</span>
            <span className="h-px flex-1 bg-gradient-to-r from-signal/40 to-transparent" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {ARCHITECTURE.map((a, i) => (
              <Reveal key={a.title} delay={0.08 * i} className="min-w-0">
                <GlowCard tilt={false} className="min-w-0" innerClassName="flex h-full flex-col p-5 sm:p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-signal/20 bg-signal/[0.06] text-signal">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
      </div>
    </section>
  );
}
