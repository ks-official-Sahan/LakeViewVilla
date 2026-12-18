// GitHub profile, repositories, events and contribution calendar for /developer.
// Read from the portfolio's signed feed (lib/github-feed.ts) when its key is set,
// else from GitHub's public API. Cached so the page HTML carries the repositories
// for crawlers, and the unauthenticated GitHub limit (60 requests an hour) is not reached.
import { cacheLife } from "next/cache";
import { fetchFeed } from "./github-feed";

const USERNAME = "ks-official-Sahan";

export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description?: string | null;
  updated_at: string;
  stargazers_count: number;
  forks_count?: number;
  language?: string | null;
  topics?: string[];
};

export type GitHubData = {
  error?: boolean;
  message?: string;
  user?: {
    login: string;
    name?: string;
    html_url: string;
    avatar_url?: string;
    bio?: string;
    followers: number;
    following?: number;
    public_repos: number;
    company?: string;
    blog?: string;
    location?: string;
  };
  repos?: Repo[];
  pinned?: Repo[];
  events?: {
    id: string;
    type: string;
    repo: { name: string; url: string };
    created_at: string;
  }[];
  /** Last year, one array of days per week. Only from the portfolio feed. */
  contributions?: { total: number; weeks: { date: string; count: number }[][] };
};

async function gh(path: string) {
  const headers: HeadersInit = {
    accept: "application/vnd.github+json",
    "user-agent": "lakeviewvilla-dev",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.authorization = `Bearer ${token}`;
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  return r.json();
}

export async function getGitHub(): Promise<GitHubData> {
  "use cache";
  // shortcut: a failed request is cached for an hour like a good one; split the lifetimes if that proves too long.
  cacheLife("hours");

  const feed = await fetchFeed(process.env.DEVELOPER_API_KEY, process.env.DEVELOPER_API_SECRET);
  if (feed) return feed;

  try {
    const [user, repos, events] = await Promise.all([
      gh(`/users/${USERNAME}`),
      gh(`/users/${USERNAME}/repos?per_page=100&sort=updated`),
      gh(`/users/${USERNAME}/events/public?per_page=20`),
    ]);

    const slimRepos: Repo[] = (Array.isArray(repos) ? repos : []).map((r: any) => ({
      id: r.id,
      name: r.name,
      html_url: r.html_url,
      description: r.description,
      updated_at: r.updated_at,
      stargazers_count: r.stargazers_count,
      forks_count: r.forks_count,
      language: r.language,
      topics: r.topics,
    }));
    const pinnedTopic = slimRepos.filter((r) => (r.topics || []).includes("pinned"));
    const byStars = [...slimRepos].sort((a, b) => b.stargazers_count - a.stargazers_count);
    const pinned = (pinnedTopic.length ? pinnedTopic : byStars).slice(0, 6);

    return {
      user: {
        login: user.login,
        name: user.name || "Sahan",
        html_url: user.html_url,
        avatar_url: user.avatar_url,
        bio: user.bio,
        followers: user.followers,
        following: user.following,
        public_repos: user.public_repos,
        company: user.company,
        blog: user.blog,
        location: user.location,
      },
      pinned,
      repos: byStars.slice(0, 12),
      events: (Array.isArray(events) ? events : [])
        .map((e: any) => ({
          id: e.id,
          type: e.type,
          repo: { name: e.repo?.name, url: `https://github.com/${e.repo?.name}` },
          created_at: e.created_at,
        }))
        .slice(0, 20),
    };
  } catch (e: any) {
    return { error: true, message: e?.message || "GitHub error" };
  }
}
