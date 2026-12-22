import { ArrowUpRight, Github } from "lucide-react";
import { Panel, Rise, Tag } from "./Primitives";
import { VervfyPlayerMock } from "./VervfyMock";

const STACK = ["Python", "FastAPI", "Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase", "Web Audio API"];

export function VervfyShowcase() {
  return (
    <section className="container relative z-10 py-24 md:py-32">
      <div id="vervfy" className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-display text-5xl font-semibold leading-none tracking-[-0.03em] text-white sm:text-6xl">
            Vervfy
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">Personal music player for the web</p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
            Upload your own tracks, whole folders if you like, and stream them back with synced
            lyrics, a live visualizer and a queue. It has its own auth, its own storage and its own
            player, with keyboard shortcuts for everything.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="https://vervfy.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition-[filter] duration-150 hover:brightness-110"
            >
              Open vervfy.com
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/samvitorsilva/Vervfy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" /> Source
            </a>
          </div>
        </div>

        <Rise>
          <Panel className="bg-navy/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
            <VervfyPlayerMock />
          </Panel>
        </Rise>
      </div>
    </section>
  );
}
