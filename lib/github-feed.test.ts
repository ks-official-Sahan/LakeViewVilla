import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { fromFeed, signature, type Feed } from "./github-feed.ts";

const repo = (
  id: number,
  name: string,
  extra: Partial<Feed["repos"][number]> = {},
): Feed["repos"][number] => ({
  id,
  name,
  html_url: `https://github.com/Me/${name}`,
  description: null,
  language: "TypeScript",
  topics: [],
  stargazers_count: id,
  forks_count: 0,
  updated_at: "2026-12-01T00:00:00Z",
  private: false,
  fork: false,
  archived: false,
  featured: false,
  ...extra,
});

const feed = (repos: Feed["repos"], events: Feed["events"] = []): Feed => ({
  user: {
    login: "Me",
    name: null,
    html_url: "https://github.com/Me",
    avatar_url: "",
    bio: null,
    followers: 1,
    following: 2,
    public_repos: 3,
  },
  repos,
  events,
  contributions: { total: 5, weeks: [[{ date: "2026-12-13", count: 5 }]] },
});

test("signs the canonical GET request the portfolio verifies", () => {
  const v1 = createHmac("sha256", "ask_x")
    .update("1700000000.GET\n/api/github/v1\n")
    .digest("hex");
  assert.equal(signature("ask_x", 1700000000), `t=1700000000,v1=${v1}`);
});

test("keeps only public repos and events, so nothing private reaches the page", () => {
  const data = fromFeed(
    feed(
      [
        repo(1, "open"),
        repo(2, "secret", { private: true, html_url: null }),
        repo(3, "forked", { fork: true }),
        repo(4, "old", { archived: true }),
        repo(5, "odd", { html_url: "javascript:alert(1)" }),
      ],
      [
        {
          id: "a",
          type: "PushEvent",
          repo: { name: "Me/open" },
          created_at: "2026-12-10T00:00:00Z",
          private: false,
        },
        {
          id: "b",
          type: "PushEvent",
          repo: { name: null },
          created_at: "2026-12-10T00:00:00Z",
          private: true,
        },
        {
          id: "c",
          type: "PushEvent",
          repo: { name: "bad name" },
          created_at: "2026-12-10T00:00:00Z",
          private: false,
        },
      ],
    ),
  );
  assert.deepEqual(
    data.repos?.map((r) => r.name),
    ["open"],
  );
  assert.deepEqual(
    data.events?.map((e) => [e.id, e.repo.url]),
    [["a", "https://github.com/Me/open"]],
  );
  assert.equal(JSON.stringify(data).includes("secret"), false);
  assert.equal(data.contributions?.total, 5);
  assert.equal(data.user?.name, "Sahan");
});

test("pins the featured repos in feed order, else the most starred", () => {
  const featured = fromFeed(
    feed([
      repo(1, "b", { featured: true }),
      repo(9, "a"),
      repo(2, "c", { featured: true }),
    ]),
  );
  assert.deepEqual(
    featured.pinned?.map((r) => r.name),
    ["b", "c"],
  );
  assert.equal("featured" in featured.pinned![0], false);
  const none = fromFeed(feed([repo(1, "b"), repo(9, "a")]));
  assert.deepEqual(
    none.pinned?.map((r) => r.name),
    ["a", "b"],
  );
});
