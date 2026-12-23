import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  Calculator,
  Code2,
  FileText,
  FolderOpen,
  Globe,
  Github,
  Music,
  Settings,
  X,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { GlowCard, Reveal, TechPill } from "./Primitives";
import { useLanguage } from "@/i18n/LanguageContext";

type AppId = "browse" | "sound" | "files" | "calendar" | "calc" | "text" | "code" | "settings";

const APPS: {
  id: AppId;
  name: string;
  icon: ComponentType<{ className?: string; style?: React.CSSProperties }>;
  tint: string;
}[] = [
  { id: "browse", name: "Novae Browse", icon: Globe, tint: "#5cc8ff" },
  { id: "sound", name: "Novae Sound", icon: Music, tint: "#818cf8" },
  { id: "files", name: "Novae Files", icon: FolderOpen, tint: "#38bdf8" },
  { id: "calendar", name: "Novae Calendar", icon: CalendarDays, tint: "#f472b6" },
  { id: "calc", name: "calc", icon: Calculator, tint: "#94a3b8" },
  { id: "text", name: "Novae Text", icon: FileText, tint: "#fbbf24" },
  { id: "code", name: "Novae Code", icon: Code2, tint: "#4ade80" },
  { id: "settings", name: "settings", icon: Settings, tint: "#cbd5e1" },
];

function buildWindowContent(dict: ReturnType<typeof useLanguage>["dict"]): Record<AppId, React.ReactNode> {
  return {
  browse: (
    <div className="p-4">
      <div className="rounded-lg bg-white/5 px-3 py-2 font-mono text-[12px] text-muted-foreground sm:py-1.5 sm:text-[11px]">novae://home</div>
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-2">
        {["Novae", "Vervfy", "GitHub", "MDN", "Arch Wiki", "Hacker News"].map((s) => (
          <div key={s} className="rounded-lg border border-white/5 bg-gradient-to-br from-signal/10 to-transparent p-3.5 text-[13px] font-medium text-white/85 sm:p-3 sm:text-xs">{s}</div>
        ))}
      </div>
    </div>
  ),
  sound: (
    <div className="p-4">
      <div className="flex items-center gap-3">
        <motion.div
          className="h-14 w-14 rounded-full bg-[conic-gradient(from_0deg,#5cc8ff,#2563eb,#5cc8ff)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <div>
          <p className="text-sm font-semibold text-white">Interstellar Drift</p>
          <p className="text-[11px] text-muted-foreground">Novae Ensemble</p>
        </div>
      </div>
      <div className="mt-4 space-y-1.5">
        {["Interstellar Drift", "Quartz Lights", "Boot Sequence", "Tahoe Blue"].map((t, i) => (
          <div key={t} className={cn("flex justify-between rounded-md px-2 py-1 text-[11px]", i === 0 ? "bg-signal/10 text-signal" : "text-white/60")}>
            <span>{t}</span><span className="text-white/30">3:0{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  ),
  files: (
    <div className="grid grid-cols-[62px_minmax(0,1fr)] text-[11px] sm:grid-cols-[90px_minmax(0,1fr)]">
      <div className="border-r border-white/5 p-3 space-y-2 text-white/60">
        <p className="text-signal">{dict.novae.filesSidebar[0]}</p><p>{dict.novae.filesSidebar[1]}</p><p>{dict.novae.filesSidebar[2]}</p><p>{dict.novae.filesSidebar[3]}</p>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        {["notes.md", "wallpapers", "boot.wav", "script.js", "todo.txt", "photo.png"].map((f) => (
          <div key={f} className="flex min-w-0 flex-col items-center gap-1.5 break-all text-center leading-tight text-white/70">
            <FolderOpen className="h-7 w-7 text-signal/80" />{f}
          </div>
        ))}
      </div>
    </div>
  ),
  calendar: (
    <div className="p-4">
      <p className="mb-2 font-display text-sm font-semibold text-white">December 2026</p>
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-muted-foreground">
        {dict.novae.weekdays.map((d, i) => <span key={i}>{d}</span>)}
        {Array.from({ length: 21 }).map((_, i) => (
          <span key={i} className={cn("rounded py-1", i === 15 ? "bg-signal text-black" : i === 10 ? "bg-signal/20 text-signal" : "text-white/70")}>{i + 1}</span>
        ))}
      </div>
    </div>
  ),
  calc: (
    <div className="p-4">
      <div className="rounded-lg bg-black/50 p-3 text-right font-mono text-2xl text-white">4,096</div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "=", "+"].map((k) => (
          <div key={k} className={cn("rounded-md py-1.5 text-center text-xs", /[÷×−+＝=]/.test(k) ? "bg-signal/20 text-signal" : "bg-white/5 text-white/80")}>{k}</div>
        ))}
      </div>
    </div>
  ),
  text: (
    <div className="p-4 font-mono text-[11px] leading-relaxed text-white/80">
      <p className="text-signal"># Novae OS</p>
      <p className="mt-2">{dict.novae.textBody}</p>
      <p className="mt-2 text-white/40">_</p>
    </div>
  ),
  code: (
    <div className="grid grid-cols-2 text-[10px]">
      <pre className="overflow-x-auto border-r border-white/5 p-3 font-mono leading-relaxed text-white/80">
        {`<div id="app">\n  <h1>Hello Novae</h1>\n</div>\n\n<script>\n  console.log("hi");\n</script>`}
      </pre>
      <div className="min-w-0 p-3"><h1 className="break-words font-display text-base text-white sm:text-lg">Hello Novae</h1></div>
    </div>
  ),
  settings: (
    <div className="space-y-3 p-4 text-[11px]">
      {dict.novae.settingsRows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2">
          <span className="text-white/70">{k}</span><span className="text-signal">{v}</span>
        </div>
      ))}
    </div>
  ),
  };
}

function NovaeDesktop() {
  const { dict } = useLanguage();
  const WINDOW_CONTENT = buildWindowContent(dict);
  const apps = APPS.map((a) =>
    a.id === "calc"
      ? { ...a, name: dict.novae.appCalculator }
      : a.id === "settings"
        ? { ...a, name: dict.novae.appSettings }
        : a,
  );
  const [open, setOpen] = useState<AppId | null>("browse");
  const app = apps.find((a) => a.id === open);

  return (
    <div className="relative h-[362px] w-full select-none overflow-hidden rounded-[inherit] bg-[radial-gradient(120%_90%_at_20%_0%,#1d3a7a_0%,#0b1222_45%,#02030a_100%)] sm:aspect-[16/10.5] sm:h-auto">
      {/* aurora */}
      <motion.div
        className="absolute -left-1/4 top-1/3 h-[60%] w-[90%] rounded-full bg-[radial-gradient(closest-side,rgba(92,200,255,0.35),transparent)] blur-2xl"
        animate={{ x: [0, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40" />

      {/* menu bar */}
      <div className="relative z-20 flex h-8 items-center justify-between border-b border-white/5 bg-black/40 px-3 font-mono text-[11px] text-white/80 backdrop-blur-md sm:h-7 sm:text-[10px]">
        <div className="flex items-center gap-3">
          <span className="text-signal">◆</span>
          <span>{app?.name ?? "Finder"}</span>
          <span className="hidden text-white/40 min-[480px]:inline">{dict.novae.menuFile}</span>
          <span className="hidden text-white/40 min-[480px]:inline">{dict.novae.menuEdit}</span>
          <span className="hidden text-white/40 min-[480px]:inline">{dict.novae.menuView}</span>
        </div>
        <span className="hidden min-[380px]:inline">Dec 22 · 16:11</span>
      </div>

      {/* window */}
      <AnimatePresence mode="wait">
        {app && (
          <motion.div
            key={app.id}
            drag
            dragConstraints={{ left: -40, right: 40, top: -10, bottom: 10 }}
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute left-1/2 top-[7%] z-10 w-[94%] max-w-[360px] -translate-x-1/2 overflow-hidden rounded-xl border border-white/10 bg-[#0a101d]/80 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:top-[14%] sm:w-[82%] sm:max-w-[320px]"
          >
            <div className="flex h-9 items-center gap-1.5 border-b border-white/5 px-3 sm:h-8">
              <button onClick={() => setOpen(null)} aria-label={dict.novae.close} className="h-3.5 w-3.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
              <span className="ml-2 flex items-center gap-1.5 text-[12px] font-medium text-white/80 sm:text-[11px]">
                <app.icon className="h-3.5 w-3.5 sm:h-3 sm:w-3" style={{ color: app.tint }} />
                {app.name}
              </span>
            </div>
            <div className="max-h-[205px] min-h-[165px] overflow-x-hidden overflow-y-auto sm:max-h-[220px] sm:min-h-[150px]">{WINDOW_CONTENT[app.id]}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* dock */}
      <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center">
        <div className="flex max-w-[calc(100%-16px)] items-end gap-1 rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-2 backdrop-blur-xl sm:gap-1.5 sm:px-3">
          {apps.map((a) => (
            <button
              key={a.id}
              onClick={() => setOpen(a.id)}
              title={a.name}
              aria-label={a.name}
              className="group relative flex shrink-0 flex-col items-center"
            >
              <motion.span
                whileHover={{ scale: 1.35, y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className={cn(
                  "grid h-7 w-7 place-items-center rounded-[9px] border border-white/10 shadow-lg min-[400px]:h-9 min-[400px]:w-9 sm:h-9 sm:w-9",
                  open === a.id && "ring-1 ring-white/40"
                )}
                style={{ background: `linear-gradient(145deg, ${a.tint}40, rgba(5,9,19,0.95))` }}
              >
                <a.icon className="h-4 w-4" style={{ color: a.tint }} />
              </motion.span>
              <span className={cn("mt-1 h-1 w-1 rounded-full transition-opacity", open === a.id ? "bg-white/80" : "bg-transparent")} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NovaeShowcase() {
  const { dict } = useLanguage();
  return (
    <section className="container relative z-10 py-20 sm:py-28 md:py-36">
      <div id="novae" className="grid scroll-mt-28 items-center gap-10 sm:gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Reveal className="order-2 lg:order-1">
          <GlowCard radius={24} tilt={false} innerClassName="bg-black">
            <NovaeDesktop />
          </GlowCard>
          <p className="label-mono mt-4 text-center">{dict.novae.hint}</p>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="label-mono text-signal">{dict.novae.featured}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-signal/40 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-5xl font-semibold leading-none tracking-tight text-white sm:text-7xl md:text-8xl">
              Novae<span className="text-signal">-</span>OS
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
              {dict.novae.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/70">
              {dict.novae.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-signal shadow-[0_0_8px_#5cc8ff]" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "ES Modules", "No build step", "localStorage"].map((s) => (
                <TechPill key={s}>{s}</TechPill>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <a
              href="https://github.com/samvitorsilva/Novae-OS"
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm text-white transition-colors hover:border-signal/40 hover:bg-signal/[0.06]"
            >
              <Github className="h-4 w-4" /> {dict.novae.githubCta}
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
