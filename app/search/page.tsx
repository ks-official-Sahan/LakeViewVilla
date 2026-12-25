import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Search — Lake View Villa Tangalle",
  description: "Search Lake View Villa Tangalle content.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/search" },
};

type Props = { searchParams: Promise<{ q?: string | string[] }> };

async function Query({ searchParams }: Props) {
  const { q } = await searchParams;
  return <strong>{[q].flat()[0]?.trim() || "—"}</strong>;
}

export default function Page({ searchParams }: Props) {
  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Search</h1>
      <p className="lede soft mt-6">Try: “stays”, “gallery”, “visit”.</p>
      <div className="card mt-8">
        <p >
          Query:{" "}
          <Suspense fallback={<strong>—</strong>}>
            <Query searchParams={searchParams} />
          </Suspense>
        </p>
      </div>
    </section>
  );
}
