// The portfolio's signed GitHub feed (GET /api/github/v1, see the portfolio's
// docs/headless-api.md). It is the owner's curated view: featured repos first,
// hidden repos left out, and a contribution calendar. Server-only: the secret
// signs the request here and never reaches the browser.
import { createHmac } from "node:crypto";
import type { GitHubData, Repo } from "./github";

export const FEED_URL = "https://sahansachintha.vercel.app/api/github/v1";
const PATH = "/api/github/v1";

type FeedRepo = {
  id: number;
  name: string;
  html_url: string | null;
  description: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  private: boolean;
  fork: boolean;
  archived: boolean;
  featured: boolean;
};

export type Feed = {
  user: {
    login: string;
    name: string | null;
    html_url: string;
    avatar_url: string;
    bio: string | null;
    followers: number;
    following: number;
    public_repos: number;
  };
  repos: FeedRepo[];
  events: {
    id: string;
    type: string;
    repo: { name: string | null };
    created_at: string;
    private: boolean;
  }[];
  contributions: {
    total: number;
    weeks: { date: string; count: number }[][];
  } | null;
};

/** `X-Sahan-Signature` for a GET with no query, at unix second `t`. */
export function signature(secret: string, t: number): string {
  const v1 = createHmac("sha256", secret)
    .update(`${t}.GET\n${PATH}\n`)
    .digest("hex");
  return `t=${t},v1=${v1}`;
}

const GITHUB_REPO = /^https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/;
const REPO_NAME = /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/;

/**
 * Maps the feed to this page's shape. Only public data is kept: a private repo
 * (shown in the feed without a link) and a private event (no repo name) are
 * dropped, so nothing private reaches this public page.
 */
export function fromFeed(feed: Feed): GitHubData {
  const repos: (Repo & { featured: boolean })[] = feed.repos
    .filter(
      (r) =>
        !r.private &&
        !r.fork &&
        !r.archived &&
        r.html_url &&
        GITHUB_REPO.test(r.html_url),
    )
    .map((r) => ({
      id: r.id,
      name: r.name,
      html_url: r.html_url!,
      description: r.description,
      updated_at: r.updated_at,
      stargazers_count: r.stargazers_count,
      forks_count: r.forks_count,
      language: r.language,
      topics: r.topics,
      featured: r.featured,
    }));
  const strip = ({
    featured: _,
    ...repo
  }: Repo & { featured: boolean }): Repo => repo;
  const featured = repos.filter((r) => r.featured);
  const byStars = [...repos].sort(
    (a, b) => b.stargazers_count - a.stargazers_count,
  );

  return {
    user: {
      login: feed.user.login,
      name: feed.user.name || "Sahan",
      html_url: feed.user.html_url,
      avatar_url: feed.user.avatar_url,
      bio: feed.user.bio ?? undefined,
      followers: feed.user.followers,
      following: feed.user.following,
      public_repos: feed.user.public_repos,
    },
    // The feed already orders featured repos the way the owner chose.
    pinned: (featured.length ? featured : byStars).slice(0, 6).map(strip),
    repos: byStars.slice(0, 12).map(strip),
    events: feed.events
      .filter((e) => !e.private && e.repo.name && REPO_NAME.test(e.repo.name))
      .slice(0, 20)
      .map((e) => ({
        id: e.id,
        type: e.type,
        repo: { name: e.repo.name!, url: `https://github.com/${e.repo.name}` },
        created_at: e.created_at,
      })),
    contributions: feed.contributions ?? undefined,
  };
}

/** The feed as this page's data, or null when unconfigured or unavailable (the caller falls back to GitHub). */
export async function fetchFeed(
  keyId: string | undefined,
  secret: string | undefined,
): Promise<GitHubData | null> {
  if (!keyId || !secret) return null;
  try {
    const res = await fetch(FEED_URL, {
      headers: {
        "X-Sahan-Key": keyId,
        "X-Sahan-Signature": signature(secret, Math.floor(Date.now() / 1000)),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    // Maintenance mode answers 503 with HTML, so check before parsing.
    if (
      !res.ok ||
      !res.headers.get("content-type")?.includes("application/json")
    ) {
      console.warn(`GitHub feed ${res.status}, using GitHub's public API`);
      return null;
    }
    return fromFeed((await res.json()) as Feed);
  } catch (e: any) {
    console.warn(
      `GitHub feed failed (${e?.message}), using GitHub's public API`,
    );
    return null;
  }
}
