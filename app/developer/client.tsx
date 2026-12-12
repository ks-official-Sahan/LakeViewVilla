"use client";

import useSWR from "swr";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
} from "@tabler/icons-react";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description?: string | null;
  updated_at: string;
  stargazers_count: number;
  language?: string | null;
};

type GH = {
  user?: {
    login: string;
    name?: string;
    html_url: string;
    bio?: string;
    followers: number;
    public_repos: number;
  };
  repos?: Repo[];
  pinned?: Repo[];
  events?: {
    id: string;
    type: string;
    repo: { name: string; url: string };
    created_at: string;
  }[];
};

type Status = {
  results: { label: string; url: string; ok: boolean; latency: number }[];
};

const PORTFOLIO = "https://sahansachintha.vercel.app";
const GITHUB = "https://github.com/ks-official-sahan";
const EMAIL = "mailto:ks.official.sahan@gmail.com";
const WHATSAPP =
  "https://wa.me/94768701148?text=Hello%20Sahan.%20I%20want%20to%20contact%20you.%20I%20saw%20your%20portfolio%20from%20lake%20view%20villa.";

const fetcher = (u: string) => fetch(u).then((r) => r.json());

// Fixed locale and zone so every visitor sees the same date.
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const EVENT_LABEL: Record<string, string> = {
  PushEvent: "Pushed to",
  CreateEvent: "Created",
  PullRequestEvent: "Pull request in",
  IssuesEvent: "Issue in",
  WatchEvent: "Starred",
  ForkEvent: "Forked",
  ReleaseEvent: "Released",
};

export default function DeveloperClient() {
  const { data: gh, error } = useSWR<GH>("/api/dev/github", fetcher, {
    refreshInterval: 60_000,
    keepPreviousData: true,
    revalidateOnFocus: false,
    dedupingInterval: 30_000,
  });

  const { data: status } = useSWR<Status>("/api/dev/status", fetcher, {
    refreshInterval: 30_000,
    keepPreviousData: true,
    revalidateOnFocus: false,
    dedupingInterval: 15_000,
  });

  const user = gh?.user;
  const work = (gh?.pinned?.length ? gh.pinned : gh?.repos ?? []).slice(0, 6);
  const events = (gh?.events ?? []).slice(0, 8);

  // The fastest address that answers; the .vercel.app one when none do.
  const up = (status?.results ?? []).filter((r) => r.ok);
  const best = up.length
    ? up.reduce((a, b) => (a.latency < b.latency ? a : b))
    : null;
  const portfolio = best?.url ?? PORTFOLIO;

  const contacts = [
    { name: "GitHub", href: user?.html_url ?? GITHUB, Icon: IconBrandGithub },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/sahan-sachintha",
      Icon: IconBrandLinkedin,
    },
    { name: "Email", href: EMAIL, Icon: Mail },
    { name: "WhatsApp", href: WHATSAPP, Icon: IconBrandWhatsapp },
  ];

  return (
    <>
      <section className="wrap planks pt-10 pb-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-12 lg:col-span-6">
          <h1 className="settle text-[clamp(2rem,5vw,4.5rem)]">Sahan Sachintha</h1>
          <p className="lede soft mt-8">
            Full-stack engineer in Sri Lanka. I designed and built this site for Lake View
            Villa, and I make web apps with Next.js, TypeScript and React, from the first
            sketch to the deploy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-book"
            >
              See my portfolio
            </a>
            <Link href="/developer/cv" className="btn">
              Read my CV
            </Link>
          </div>
          <p className="soft mt-6 text-sm" aria-live="polite">
            {best
              ? `${new URL(best.url).host} is up, answering in ${Math.round(best.latency)} ms.`
              : `Portfolio at ${new URL(PORTFOLIO).host}.`}
          </p>
        </div>

        <ul className="rows col-span-12 mt-12 lg:col-span-5 lg:col-start-8 lg:mt-2">
          {contacts.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center gap-4 transition-colors duration-200 hover:text-(--accent)"
              >
                <Icon className="size-5 shrink-0" aria-hidden />
                <span className="flex-1">{name}</span>
                <ArrowUpRight
                  className="size-4 shrink-0 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap planks sec">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)]">Selected work</h2>
            <p className="soft mt-4">
              {user
                ? `${user.public_repos} public repositories on GitHub, ${user.followers} followers.`
                : "Public repositories on GitHub."}
            </p>
          </div>
          <ol className="rows col-span-12 mt-10 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {work.map((r) => (
              <li key={r.id} className="py-5">
                <h3 className="text-lg">
                  <a
                    className="link link-hover inline-flex min-h-11 items-center md:min-h-0"
                    href={r.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {r.name}
                  </a>
                </h3>
                {r.description ? <p className="soft mt-1">{r.description}</p> : null}
                <p className="soft mt-1 text-sm">
                  {[r.language, `updated ${day(r.updated_at)}`].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
            {!work.length ? (
              <li className="soft py-5">
                {error ? "GitHub did not answer. Try again shortly." : "Loading repositories…"}
              </li>
            ) : null}
          </ol>
        </div>
      </section>

      <section className="wrap planks sec">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)]">Recent activity</h2>
          <p className="soft mt-4">Public GitHub events, refreshed every minute.</p>
        </div>
        <ol className="rows col-span-12 mt-10 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {events.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center gap-x-3 py-2">
              <span className="soft">{EVENT_LABEL[e.type] ?? e.type.replace("Event", "")}</span>
              <a
                className="link link-hover inline-flex min-h-11 items-center"
                href={`https://github.com/${e.repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {e.repo.name}
              </a>
              <time className="soft ml-auto text-sm" dateTime={e.created_at}>
                {day(e.created_at)}
              </time>
            </li>
          ))}
          {!events.length ? (
            <li className="soft py-4">{error ? "No activity to show." : "Loading activity…"}</li>
          ) : null}
        </ol>
      </section>
    </>
  );
}
