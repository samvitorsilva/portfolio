import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  describeEvent,
  GITHUB_USER,
  loadGitHub,
  timeAgo,
  type ContributionDay,
  type GhEvent,
  type GhRepo,
  type GhUser,
} from "@/lib/github";
import { Panel, SectionTitle } from "./Primitives";

const LEVEL_BG = ["rgba(92,200,255,0.05)", "rgba(92,200,255,0.22)", "rgba(92,200,255,0.42)", "rgba(92,200,255,0.68)", "#5cc8ff"];

function contributionsFromEvents(events: GhEvent[]): ContributionDay[] {
  const counts = new Map<string, number>();
  for (const e of events) {
    const key = e.created_at.slice(0, 10);
    const n = e.type === "PushEvent" ? Math.max(1, e.payload.commits?.length ?? 1) : 1;
    counts.set(key, (counts.get(key) ?? 0) + n);
  }
  const days: ContributionDay[] = [];
  const today = new Date();
  for (let i = 83; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = counts.get(key) ?? 0;
    days.push({ date: key, count, level: count === 0 ? 0 : (Math.min(4, Math.ceil(count / 2)) as ContributionDay["level"]) });
  }
  return days;
}

function ContributionGrid({ days }: { days: ContributionDay[] }) {
  const weeks: (ContributionDay | null)[][] = [];
  const first = days[0] ? new Date(days[0].date + "T00:00:00") : new Date();
  const padded: (ContributionDay | null)[] = [
    ...Array.from({ length: first.getDay() }, () => null),
    ...days,
  ];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));

  return (
    <motion.div
      className="overflow-x-auto"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex gap-[3px]" style={{ width: weeks.length * 13 }}>
        {weeks.map((w, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {Array.from({ length: 7 }).map((_, di) => {
              const d = w[di];
              return (
                <span
                  key={di}
                  title={d ? `${d.count} contributions on ${d.date}` : undefined}
                  className="h-[10px] w-[10px] rounded-[2px]"
                  style={{ background: d ? LEVEL_BG[d.level] : "transparent" }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function RepoRow({ repo }: { repo: GhRepo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-start justify-between gap-6 border-t border-white/[0.06] py-5 transition-colors first:border-t-0"
    >
      <div className="min-w-0">
        <p className="font-medium text-white transition-colors group-hover:text-signal">{repo.name}</p>
        <p className="mt-1 max-w-xl text-sm text-muted-foreground">{repo.description ?? "No description."}</p>
      </div>
      <span className="shrink-0 pt-0.5 text-[13px] text-muted-foreground">{repo.language ?? "—"}</span>
      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
    </a>
  );
}

export function GitHubActivity() {
  const [data, setData] = useState<{
    user: GhUser | null;
    repos: GhRepo[];
    events: GhEvent[];
    contributions: ContributionDay[] | null;
  } | null>(null);

  useEffect(() => {
    let alive = true;
    loadGitHub().then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, []);

  const days = useMemo(() => {
    if (!data) return [];
    if (data.contributions && data.contributions.length > 0) return data.contributions;
    return contributionsFromEvents(data.events);
  }, [data]);
  const total = days.reduce((a, d) => a + d.count, 0);

  return (
    <section className="container relative z-10 py-24 md:py-32">
      <SectionTitle id="github" title="On GitHub">
        <p>Live from the public GitHub API.</p>
      </SectionTitle>

      <Panel className="p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[15px] text-white">
            {data ? (
              <>
                <span className="font-semibold">{total.toLocaleString()}</span> contributions in the last
                365 days
              </>
            ) : (
              "Loading contributions…"
            )}
          </p>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-white"
          >
            @{GITHUB_USER} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        {data ? (
          <ContributionGrid days={days} />
        ) : (
          <div className="h-[84px] animate-pulse rounded bg-white/[0.03]" />
        )}
        <div className="mt-3 flex items-center justify-end gap-1 text-[13px] text-muted-foreground">
          Less
          {LEVEL_BG.map((c, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />
          ))}
          More
        </div>
      </Panel>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel className="px-6 py-2 sm:px-8">
          {(data?.repos ?? []).map((r) => (
            <RepoRow key={r.name} repo={r} />
          ))}
          {!data && <div className="h-32 animate-pulse rounded bg-white/[0.03]" />}
        </Panel>

        <Panel className="p-6 sm:p-8">
          <p className="mb-4 text-sm text-muted-foreground">Recent activity</p>
          <ul className="space-y-3.5">
            {(data?.events ?? []).slice(0, 6).map((e) => (
              <li key={e.id} className="flex gap-3">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" />
                <div className="min-w-0">
                  <p className="truncate text-sm text-white/80">{describeEvent(e)}</p>
                  <p className="text-[13px] text-muted-foreground">{timeAgo(e.created_at)}</p>
                </div>
              </li>
            ))}
            {!data && <li className="h-32 animate-pulse rounded bg-white/[0.03]" />}
          </ul>
        </Panel>
      </div>
    </section>
  );
}
