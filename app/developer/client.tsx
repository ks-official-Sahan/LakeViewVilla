"use client";

import useSWR from "swr";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
} from "@tabler/icons-react";
import type { GitHubData as GH } from "@/lib/github";

// sahansachintha.com is down; the .vercel.app address is the live portfolio.
const PORTFOLIO = "https://sahansachintha.vercel.app";
const CV = `${PORTFOLIO}/cv`;
const CASE_STUDY = `${PORTFOLIO}/works/lakeview-villa-tangalle`;
const GITHUB = "https://github.com/ks-official-sahan";
const EMAIL = "mailto:ks.official.sahan@gmail.com";
const WHATSAPP =
  "https://wa.me/94768701148?text=Hello%20Sahan.%20I%20want%20to%20contact%20you.%20I%20saw%20your%20portfolio%20from%20lake%20view%20villa.";

// Throw on non-2xx so SWR keeps the last good data instead of an error body.
const fetcher = (u: string) =>
  fetch(u).then((r) => {
    if (!r.ok) throw new Error(`${u} ${r.status}`);
    return r.json();
  });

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

type Weeks = NonNullable<GH["contributions"]>["weeks"];
const CELL = 11;
const GAP = 3;
const LEVEL = ["opacity-[0.08]", "opacity-30", "opacity-55", "opacity-80", "opacity-100"];

// A year of contributions as GitHub draws it: one column per week, Sunday on top.
function Calendar({ weeks, total }: { weeks: Weeks; total: number }) {
  const max = Math.max(1, ...weeks.flat().map((d) => d.count));
  const level = (n: number) => (n === 0 ? 0 : Math.min(4, Math.ceil((n / max) * 4)));
  const width = weeks.length * (CELL + GAP) - GAP;
  const height = 7 * (CELL + GAP) - GAP;
  return (
    // Right-to-left scroll so a narrow screen opens on the newest weeks.
    <div className="overflow-x-auto [direction:rtl]">
      <svg
        role="img"
        aria-label={`${total.toLocaleString("en-GB")} contributions in the last year, one square per day`}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="[direction:ltr]"
      >
        {weeks.map((week, x) =>
          week.map((d) => (
            <rect
              key={d.date}
              x={x * (CELL + GAP)}
              y={new Date(`${d.date}T00:00:00Z`).getUTCDay() * (CELL + GAP)}
              width={CELL}
              height={CELL}
              rx={2.5}
              className={`fill-current ${LEVEL[level(d.count)]}`}
            >
              <title>{`${d.count} on ${day(d.date)}`}</title>
            </rect>
          )),
        )}
      </svg>
    </div>
  );
}

export default function DeveloperClient({ initial }: { initial?: GH }) {
  const { data: gh, error: fetchError } = useSWR<GH>("/api/dev/github", fetcher, {
    fallbackData: initial,
    // Loaded once per visit, on mount.
    keepPreviousData: true,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    dedupingInterval: 30_000,
  });


  const error = fetchError || (gh?.error && !gh?.repos);
  const user = gh?.user;
  const work = (gh?.pinned?.length ? gh.pinned : gh?.repos ?? []).slice(0, 6);
  const events = (gh?.events ?? []).filter((e) => e.repo?.name).slice(0, 8);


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
            Full-stack software engineer at Datalake Creative, based in Sri Lanka and
            available for remote work. I designed and built this site for Lake View Villa,
            and I build web and mobile products, from the first sketch to production.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PORTFOLIO}
              target="_blank"
              rel="me noopener noreferrer"
              className="btn btn-book"
            >
              See my portfolio
            </a>
            <a href={CV} target="_blank" rel="noopener noreferrer" className="btn">
              Read my CV
            </a>
            <a href={CASE_STUDY} target="_blank" rel="noopener noreferrer" className="btn">
              Read the case study
            </a>
          </div>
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

      {gh?.contributions ? (
        <section className="wrap planks sec">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)]">A year on GitHub</h2>
            <p className="soft mt-4">
              {gh.contributions.total.toLocaleString("en-GB")} contributions in the last year.
            </p>
          </div>
          <div className="col-span-12 mt-10 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <Calendar weeks={gh.contributions.weeks} total={gh.contributions.total} />
          </div>
        </section>
      ) : null}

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
