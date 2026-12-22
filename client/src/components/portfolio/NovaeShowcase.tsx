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
import { Panel, Rise, Tag } from "./Primitives";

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
  { id: "calc", name: "Calculator", icon: Calculator, tint: "#94a3b8" },
  { id: "text", name: "Novae Text", icon: FileText, tint: "#fbbf24" },
  { id: "code", name: "Novae Code", icon: Code2, tint: "#4ade80" },
  { id: "settings", name: "Settings", icon: Settings, tint: "#cbd5e1" },
];

const WINDOW_CONTENT: Record<AppId, React.ReactNode> = {
  browse: (
    <div className="p-4">
      <div className="rounded-lg bg-white/5 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">novae://home</div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Novae", "Vervfy", "GitHub", "MDN", "Arch Wiki", "HN"].map((s) => (
          <div key={s} className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2.5 text-xs leading-tight text-white/80">{s}</div>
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
    <div className="grid grid-cols-[90px_1fr] text-[11px]">
      <div className="border-r border-white/5 p-3 space-y-2 text-white/60">
        <p className="text-signal">Desktop</p><p>Documents</p><p>Music</p><p>Downloads</p>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        {["notes.md", "wallpapers", "boot.wav", "script.js", "todo.txt", "photo.png"].map((f) => (
          <div key={f} className="flex flex-col items-center gap-1.5 text-white/70">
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
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i}>{d}</span>)}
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
      <p className="mt-2">A functional web-based desktop inspired by macOS Tahoe and Arch Linux.</p>
      <p className="mt-2 text-white/40">_</p>
    </div>
  ),
  code: (
    <div className="grid grid-cols-2 text-[10px]">
      <pre className="border-r border-white/5 p-3 font-mono leading-relaxed text-white/80">
        {`<div id="app">\n  <h1>Hello Novae</h1>\n</div>\n\n<script>\n  console.log("hi");\n</script>`}
      </pre>
      <div className="p-3"><h1 className="font-display text-lg text-white">Hello Novae</h1></div>
    </div>
  ),
  settings: (
    <div className="space-y-3 p-4 text-[11px]">
      {[["Theme", "Dark"], ["Wallpaper", "Navy Aurora"], ["System", "Web · ES modules"], ["Storage", "localStorage"]].map(([k, v]) => (
        <div key={k} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2">
          <span className="text-white/70">{k}</span><span className="text-signal">{v}</span>
        </div>
      ))}
    </div>
  ),
};

function NovaeDesktop() {
  const [open, setOpen] = useState<AppId | null>("browse");
  const app = APPS.find((a) => a.id === open);

  return (
    <div className="relative aspect-[16/10.5] w-full select-none overflow-hidden rounded-[inherit] bg-[radial-gradient(120%_90%_at_20%_0%,#1d3a7a_0%,#0b1222_45%,#02030a_100%)]">
      {/* aurora */}
      <div className="absolute -left-1/4 top-1/3 h-[60%] w-[90%] rounded-full bg-[radial-gradient(closest-side,rgba(92,200,255,0.28),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40" />

      {/* menu bar */}
      <div className="relative z-20 flex h-7 items-center justify-between border-b border-white/5 bg-black/40 px-3 text-[11px] text-white/80">
        <div className="flex items-center gap-3">
          <span className="text-signal">◆</span>
          <span>{app?.name ?? "Finder"}</span>
          <span className="text-white/40">File</span>
          <span className="text-white/40">Edit</span>
          <span className="text-white/40">View</span>
        </div>
        <span>Dec 22 · 16:11</span>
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
            className="absolute left-1/2 top-[13%] z-10 h-[248px] w-[64%] max-w-[330px] -translate-x-1/2 overflow-hidden rounded-xl border border-white/15 bg-[#0d1524] shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
          >
            <div className="flex h-8 items-center gap-1.5 border-b border-white/5 px-3">
              <button onClick={() => setOpen(null)} aria-label="Close" className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 flex items-center gap-1.5 text-[11px] font-medium text-white/80">
                <app.icon className="h-3 w-3" style={{ color: app.tint }} />
                {app.name}
              </span>
            </div>
            <div className="h-[216px] overflow-hidden">{WINDOW_CONTENT[app.id]}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* dock */}
      <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center">
        <div className="flex items-end gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2 backdrop-blur-xl">
          {APPS.map((a) => (
            <button
              key={a.id}
              onClick={() => setOpen(a.id)}
              title={a.name}
              aria-label={a.name}
              className="group relative flex flex-col items-center"
            >
              <motion.span
                whileHover={{ scale: 1.35, y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-[9px] border border-white/10 shadow-lg sm:h-9 sm:w-9",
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
  return (
    <section className="container relative z-10 py-24 md:py-32">
      <div id="novae" className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <Rise className="order-2 lg:order-1">
          <Panel className="overflow-hidden bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
            <NovaeDesktop />
          </Panel>
          <p className="mt-3 text-sm text-muted-foreground">
            Try it: open an app from the dock, drag its window.
          </p>
        </Rise>

        <div className="order-1 lg:order-2">
          <h2 className="font-display text-5xl font-semibold leading-none tracking-[-0.03em] text-white sm:text-6xl">
            Novae-OS
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            A desktop environment for the browser, after macOS Tahoe and Arch Linux
          </p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
            Boot animation, login, a window manager that drags, resizes and minimizes, a dock and a
            menu bar, plus eight working apps: Browse, Sound, Files, Calendar, Calculator, Text,
            Code and Settings. Pure HTML, CSS and JavaScript, no build step.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["HTML", "CSS", "JavaScript", "ES Modules", "localStorage"].map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <a
            href="https://github.com/samvitorsilva/Novae-OS"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
          >
            <Github className="h-4 w-4" /> View on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
