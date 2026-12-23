export const GITHUB_USER = "samvitorsilva";

export type GhUser = {
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  created_at: string;
  avatar_url: string;
  html_url: string;
};

export type GhRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  pushed_at: string;
  fork: boolean;
};

export type GhEvent = {
  id: string;
  type: string;
  repo: { name: string };
  payload: {
    ref_type?: string;
    ref?: string;
    action?: string;
    commits?: { sha: string; message: string }[];
    size?: number;
    ref_count?: number;
  };
  created_at: string;
};

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const CACHE_KEY = "samfolio:gh:v2";
const CACHE_TTL = 30 * 60 * 1000;

type Snapshot = {
  at: number;
  user: GhUser | null;
  repos: GhRepo[];
  events: GhEvent[];
  contributions: ContributionDay[] | null;
};

function readCache(): Snapshot | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Snapshot;
    if (Date.now() - parsed.at > CACHE_TTL) return null;
    return parsed;
  } catch {
    return null;
  }
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function fetchContributions(): Promise<ContributionDay[] | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      contributions: { date: string; count: number; level: number }[];
    };
    return data.contributions.slice(-365).map((d) => ({
      date: d.date,
      count: d.count,
      level: Math.max(0, Math.min(4, d.level)) as ContributionDay["level"],
    }));
  } catch {
    return null;
  }
}

export async function loadGitHub(): Promise<Snapshot> {
  const cached = readCache();
  if (cached) return cached;

  const [user, repos, events, contributions] = await Promise.all([
    getJson<GhUser>(`https://api.github.com/users/${GITHUB_USER}`),
    getJson<GhRepo[]>(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`),
    getJson<GhEvent[]>(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`),
    fetchContributions(),
  ]);

  const snapshot: Snapshot = {
    at: Date.now(),
    user,
    repos: (repos ?? []).filter((r) => !r.fork),
    events: events ?? [],
    contributions,
  };
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    /* storage full or unavailable */
  }
  return snapshot;
}

export function describeEvent(e: GhEvent, locale: "en" | "pt-BR" = "en"): string {
  const repo = e.repo.name.split("/")[1];
  const pt = locale === "pt-BR";
  if (pt) {
    switch (e.type) {
      case "PushEvent":
        return `${e.payload.size ?? e.payload.commits?.length ?? 1} commit(s) enviados para ${repo}`;
      case "CreateEvent":
        return `${e.payload.ref_type ?? "recurso"} criado${e.payload.ref ? ` ${e.payload.ref}` : ""} em ${repo}`;
      case "PullRequestEvent":
        return `${e.payload.action === "closed" ? "Fechou" : "Abriu"} um pull request em ${repo}`;
      case "IssuesEvent":
        return `${e.payload.action === "closed" ? "Fechou" : "Abriu"} uma issue em ${repo}`;
      case "WatchEvent":
        return `Deu estrela em ${repo}`;
      case "ForkEvent":
        return `Forkou ${repo}`;
      case "DeleteEvent":
        return `${e.payload.ref_type} ${e.payload.ref ?? ""} excluído em ${repo}`;
      case "PublicEvent":
        return `Tornou ${repo} público`;
      default:
        return `Atividade em ${repo}`;
    }
  }
  switch (e.type) {
    case "PushEvent":
      return `Pushed ${e.payload.size ?? e.payload.commits?.length ?? 1} commit(s) to ${repo}`;
    case "CreateEvent":
      return `Created ${e.payload.ref_type ?? "resource"}${e.payload.ref ? ` ${e.payload.ref}` : ""} in ${repo}`;
    case "PullRequestEvent":
      return `${e.payload.action === "closed" ? "Closed" : "Opened"} a pull request in ${repo}`;
    case "IssuesEvent":
      return `${e.payload.action === "closed" ? "Closed" : "Opened"} an issue in ${repo}`;
    case "WatchEvent":
      return `Starred ${repo}`;
    case "ForkEvent":
      return `Forked ${repo}`;
    case "DeleteEvent":
      return `Deleted ${e.payload.ref_type} ${e.payload.ref ?? ""} in ${repo}`;
    case "PublicEvent":
      return `Made ${repo} public`;
    default:
      return `Activity in ${repo}`;
  }
}

export function timeAgo(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  const m = Math.floor(diff / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.floor(mo / 12)}y ago`;
}
