"use client";
import { SITE_URL } from "@/data/site";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// Content pulled/normalized from your PDF + GitHub profile
// Roles, dates and projects follow the portfolio at sahansachintha.vercel.app (about and works pages).
const PROFILE = `Full-Stack Software Engineer at Datalake Creative Ltd (UK, remote), building web and mobile products from first sketch to production. Software Engineering undergraduate (BSc Hons) with a record of shipping Android, iOS, web, desktop and admin apps, client websites and POS and inventory systems. Strengths in Next.js, React Native, NestJS, Prisma, Docker, WebSockets, CI/CD, and scalable system design.`;

export default function CVPage() {
  return (
    <main className="safe-top min-h-screen bg-background text-foreground py-10 print:py-0">
      <div className="mx-auto max-w-5xl px-4 print:px-0">
        {/* Toolbar (hidden in print) */}
        <div className="no-print print:hidden mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Curriculum Vitae</h1>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href="/developer">Back to Developer</Link>
            </Button>
            <Button onClick={() => window.print()}>Print / Save PDF</Button>
          </div>
        </div>

        {/* CV Card */}
        <article className="rounded-3xl border border-border bg-card p-8 shadow-xl print:rounded-none print:border-0 print:shadow-none print:bg-white print:text-black">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight">
                Sahan Sachintha
              </h2>
              <p className="text-muted-foreground">
                Full-Stack Software Engineer
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Tangalle, Sri Lanka • Available for remote work</p>
              <p>
                <a
                  className="underline underline-offset-4"
                  href="mailto:ks.official.sahan@gmail.com"
                >
                  ks.official.sahan@gmail.com
                </a>
              </p>
              <p>
                <a
                  className="underline underline-offset-4"
                  href="https://github.com/ks-official-sahan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/ks-official-sahan
                </a>
              </p>
              <p>
                <a
                  className="underline underline-offset-4"
                  href="https://sahansachintha.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  sahansachintha.com
                </a>
              </p>
            </div>
          </header>

          <Separator className="my-6" />

          <section className="grid gap-8 md:grid-cols-3">
            {/* Left column */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <h3 className="mb-2 text-lg font-semibold">Profile</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {PROFILE}
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold">Experience</h3>
                <ul className="space-y-5">
                  <li>
                    <p className="font-medium">
                      Software Engineer — Datalake Creative Ltd
                    </p>
                    <p className="text-xs opacity-70">2025 – Present · Full-time · United Kingdom (Remote)</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Take products from first commit to the app stores across Android, iOS, web and admin (Wizzie Words, Reaktu). Redis caching, database backup and sync with fallbacks, multi-factor auth, AI-assisted content tooling.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium">
                      Software Engineer (Contract) — Evision IT PVT Ltd
                    </p>
                    <p className="text-xs opacity-70">2025 · Sri Lanka</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Turned a finance workflow into a clickable demo (Financial Management System for Weeraman Associates), so stakeholders could judge the product by using it.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium">
                      Software Engineer (Contract) — CodyZea PVT Ltd
                    </p>
                    <p className="text-xs opacity-70">2024 · Sri Lanka</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Led the team: planned client projects and steered them from kickoff to launch (Ceynap, Ceylonmoss, Luxury POS); ran mentoring programs for new recruits.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium">
                      Software Engineer (Part-time) — ImaginecoreX PVT Ltd
                    </p>
                    <p className="text-xs opacity-70">2024 · Sri Lanka</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Part-time role alongside an internship, building web and mobile apps end to end with a team: uDocs (Expo, React Native, Supabase), DownSouth LMS (Next.js, NestJS, Prisma, Docker), Ascaorigin.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium">
                      Software Engineer (Contract) — Quantum Cod PVT Ltd
                    </p>
                    <p className="text-xs opacity-70">2023 · Sri Lanka</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Built point-of-sale, inventory and reporting systems from scratch (Ceylon Harvest POS, D-Bone Inventory), plus company websites (Team Alpha Engineering, Serene Villa Hiriketiya).
                    </p>
                  </li>
                  <li>
                    <p className="font-medium">
                      Full-Stack Developer — Freelance
                    </p>
                    <p className="text-xs opacity-70">2023 – Present · Remote</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Websites for clients in the UAE and Sri Lanka built to turn visitors into enquiries and bookings: Valorem, QuestSide, Distress Properties in Dubai, Lake View Villa Tangalle.
                    </p>
                  </li>
                  <li>
                    <p className="font-medium">
                      Software Engineering Intern — KVFX Studios
                    </p>
                    <p className="text-xs opacity-70">Jul 2023 – Jan 2024</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Backend with PHP & Node/Express, PostgreSQL/MySQL, and
                      React UI contributions.
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold">
                  Selected Projects
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      className="font-medium underline underline-offset-4"
                      target="_blank"
                      href="https://wizziewords.com"
                      rel="noreferrer"
                    >
                      Wizzie Words
                    </a>{" "}
                    — dictionary app with a word of the day and vocabulary games;
                    live on Google Play and the App Store (Datalake Creative).
                  </li>
                  <li>
                    <a
                      className="font-medium underline underline-offset-4"
                      target="_blank"
                      href="https://www.reaktu.com/"
                      rel="noreferrer"
                    >
                      Reaktu
                    </a>{" "}
                    — topic-based social platform on Android, iOS and web, with an
                    admin panel (Datalake Creative).
                  </li>
                  <li>
                    <span className="font-medium">
                      Lake View Villa Platform
                    </span>{" "}
                    — immersive, accessible, high-performance booking site.
                  </li>
                  <li>
                    <span className="font-medium">Green Roamer</span> — realtime
                    sync, role-based dashboards, analytics.
                  </li>
                  <li>
                    <a
                      className="underline underline-offset-4"
                      target="_blank"
                      href="https://wisebiz.io"
                      rel="noreferrer"
                    >
                      Wisebiz.io
                    </a>{" "}
                    •{" "}
                    <a
                      className="underline underline-offset-4"
                      target="_blank"
                      href="https://greenroamer.vercel.app"
                      rel="noreferrer"
                    >
                      Green Roamer
                    </a>{" "}
                    • PPA Web
                  </li>
                </ul>
              </div>
            </div>

            {/* Right column */}
            <aside className="space-y-8">
              <div>
                <h3 className="mb-2 text-lg font-semibold">Skills</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>TypeScript, React, Next.js, Tailwind CSS</li>
                  <li>React Native, Expo, Flutter</li>
                  <li>Node.js, NestJS, Express, GraphQL, REST/WebSockets</li>
                  <li>Python, Java</li>
                  <li>Prisma, Supabase, PostgreSQL, MySQL, MongoDB, Redis</li>
                  <li>Docker, AWS, Vercel, Cloudflare, CI/CD (GitHub Actions)</li>
                  <li>Figma</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold">Education</h3>
                <p className="text-sm text-muted-foreground">
                  BEng (Hons) Software Engineering — IIC University (via Java
                  Institute), expected 2025
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-lg font-semibold">Links</h3>
                <ul className="space-y-1 text-sm">
                  <li>
                    <a
                      className="underline underline-offset-4"
                      href="https://sahansachintha.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                    >
                      sahansachintha.vercel.app
                    </a>
                  </li>
                  <li>
                    <a
                      className="underline underline-offset-4"
                      href="https://www.linkedin.com/in/sahan-sachintha"
                      target="_blank"
                      rel="noreferrer"
                    >
                      linkedin.com/in/sahan-sachintha
                    </a>
                  </li>
                  <li>
                    <a
                      className="underline underline-offset-4"
                      href={`${SITE_URL}/developer`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      lakeviewtangalle.com/developer
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </section>
        </article>
      </div>
    </main>
  );
}
