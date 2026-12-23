import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  describeEvent,
  GITHUB_USER,
  loadGitHub,
  type ContributionDay,
  type GhEvent,
  type GhRepo,
  type GhUser,
} from "@/lib/github";
import { GlowCard, Reveal, SectionHeading } from "./Primitives";
import { useLanguage } from "@/i18n/LanguageContext";

const LEVEL_BG = ["rgba(92,200,255,0.06)", "rgba(92,200,255,0.25)", "rgba(92,200,255,0.45)", "rgba(92,200,255,0.7)", "#5cc8ff"];

/** Fallback: derive a day grid from public events when the contributions API is unavailable. */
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
    const level = Math.min(4, Math.ceil(count / 2)) as ContributionDay["level"];
    days.push({ date: key, count, level: count === 0 ? 0 : level });
  }
  return days;
}

function ContributionGrid({ days }: { days: ContributionDay[] }) {
  const weeks: ContributionDay[][] = [];
  // align start to Sunday
  const first = days[0] ? new Date(days[0].date + "T00:00:00") : new Date();
  const pad = first.getDay();
  const padded = [...Array.from({ length: pad }, () => null), ...days] as (ContributionDay | null)[];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7) as ContributionDay[]);

  return (
    <div className="-mx-1 min-w-0 max-w-full overflow-x-auto px-1 pb-1">
      <div className="flex w-max gap-[3px]">
        {weeks.map((w, wi) => (
          <div key={wi} className="flex shrink-0 flex-col gap-[3px]">
            {Array.from({ length: 7 }).map((_, di) => {
              const d = w[di];
              return (
                <motion.span
                  key={di}
                  title={d ? `${d.count} on ${d.date}` : ""}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(1.2, wi * 0.012 + di * 0.01) }}
                  className={cn("h-[10px] w-[10px] shrink-0 rounded-[2px]", d?.level === 4 && "shadow-[0_0_8px_#5cc8ff]")}
                  style={{ background: d ? LEVEL_BG[d.level] : "transparent" }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function RepoCard({ repo }: { repo: GhRepo }) {
  const { dict, timeAgo } = useLanguage();
  return (
    <a href={repo.html_url} target="_blank" rel="noreferrer" className="block h-full">
      <GlowCard tilt={false} className="min-w-0" innerClassName="flex h-full flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="min-w-0 break-words font-display text-lg font-semibold text-white">{repo.name}</p>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-signal" />
        </div>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{repo.description ?? dict.github.noDescription}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-signal" /> {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1"><Star className="h-3 w-3" /> {repo.stargazers_count}</span>
          <span className="ml-auto">{dict.github.pushedPrefix} {timeAgo(repo.pushed_at)}</span>
        </div>
      </GlowCard>
    </a>
  );
}

export function GitHubActivity() {
  const { dict, locale, formatNumber, timeAgo } = useLanguage();
  const [data, setData] = useState<{ user: GhUser | null; repos: GhRepo[]; events: GhEvent[]; contributions: ContributionDay[] | null } | null>(null);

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
    <section className="container relative z-10 py-20 sm:py-28 md:py-36">
      <SectionHeading
        id="github"
        index="05"
        eyebrow={dict.github.eyebrow}
        title={<>{dict.github.titlePre} <span className="text-signal-gradient italic">{dict.github.titleAccent}</span></>}
        description={dict.github.description}
      />

      <div className="grid gap-8 md:grid-cols-[180px_minmax(0,1fr)]">
        <div className="hidden md:block" />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
          <Reveal className="min-w-0">
            <GlowCard tilt={false} className="min-w-0" innerClassName="p-5 sm:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="label-mono">{dict.github.contributionsLabel}</p>
                  <p className="mt-2 font-display text-4xl font-semibold text-white">
                    {data ? formatNumber(total) : "—"}
                    <span className="mt-1 block text-base font-normal text-muted-foreground sm:ml-2 sm:mt-0 sm:inline">
                      {dict.github.from} {data?.user?.public_repos ?? "—"} {dict.github.publicRepos}
                    </span>
                  </p>
                </div>
                <a
                  href={`https://github.com/${GITHUB_USER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono text-[12px] text-signal hover:underline"
                >
                  @{GITHUB_USER} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              {data ? (
                <ContributionGrid days={days} />
              ) : (
                <div className="h-[84px] animate-pulse rounded-lg bg-white/[0.03]" />
              )}
              <div className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[10px] text-muted-foreground">
                {dict.github.less} {LEVEL_BG.map((c, i) => <span key={i} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />)} {dict.github.more}
              </div>
            </GlowCard>
          </Reveal>

          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              {(data?.repos ?? []).slice(0, 4).map((r, i) => (
                <Reveal key={r.name} delay={i * 0.06} className="min-w-0">
                  <RepoCard repo={r} />
                </Reveal>
              ))}
              {!data && <div className="h-40 animate-pulse rounded-2xl bg-white/[0.03]" />}
            </div>

            <Reveal delay={0.1} className="min-w-0">
              <GlowCard tilt={false} className="min-w-0" innerClassName="h-full p-5 sm:p-6">
                <p className="label-mono mb-4 flex items-center gap-2">
                  <GitBranch className="h-3.5 w-3.5 text-signal" /> {dict.github.recentActivity}
                </p>
                <ul className="space-y-3">
                  {(data?.events ?? []).slice(0, 6).map((e) => (
                    <li key={e.id} className="flex gap-3 text-[13px]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal/70" />
                      <div className="min-w-0">
                        <p className="truncate text-white/80">{describeEvent(e, locale)}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">{timeAgo(e.created_at)}</p>
                      </div>
                    </li>
                  ))}
                  {!data && <li className="h-40 animate-pulse rounded-lg bg-white/[0.03]" />}
                </ul>
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
