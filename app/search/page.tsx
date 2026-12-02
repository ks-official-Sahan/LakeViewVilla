import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search — Lake View Villa Tangalle",
  description: "Search Lake View Villa Tangalle content.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/search" },
};

export default function Page({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const q = searchParams?.q?.trim() ?? "";
  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Search</h1>
      <p className="lede soft mt-6">Try: “stays”, “gallery”, “visit”.</p>
      <div className="card mt-8">
        <p >
          Query: <strong>{q || "—"}</strong>
        </p>
      </div>
    </section>
  );
}
