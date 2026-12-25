import { type NextRequest, NextResponse } from "next/server"
import { readBody } from "@/lib/read-body"

// global-error sends the most: a stack of up to 4,000 characters.
const MAX_BODY_BYTES = 16 * 1024

// Anyone can post here, so a value stays on one log line and short.
const clean = (v: unknown, max = 200) => String(v ?? "").replace(/\s+/g, " ").slice(0, max)

type Metric = { name: string; value: number; rating?: string; url?: string }

const isMetric = (m: unknown): m is Metric =>
  !!m && typeof (m as Metric).name === "string" && typeof (m as Metric).value === "number"

// Web-vitals from components/analytics/web-vitals.tsx (one batch per page view: { metrics: [...] }),
// or an error report from app/global-error.tsx ({ type: "global-error", ... }).
export async function POST(request: NextRequest) {
  const raw = await readBody(request, MAX_BODY_BYTES)
  if (raw === null) return new NextResponse(null, { status: 413 })

  let body: any
  try {
    body = JSON.parse(raw)
  } catch {
    return new NextResponse(null, { status: 400 })
  }

  if (body?.type === "global-error") {
    console.log("[global-error]", JSON.stringify({ message: clean(body.message, 500), url: clean(body.url), digest: clean(body.digest) }))
    return new NextResponse(null, { status: 204 })
  }

  // A single metric is still accepted from older pages that are open in someone's tab.
  const metrics = (Array.isArray(body?.metrics) ? body.metrics : [body]).filter(isMetric).slice(0, 10)
  if (!metrics.length) return new NextResponse(null, { status: 400 })

  // One line per page view, readable in the host's runtime logs (Vercel: Logs, filter "[vitals]").
  const url = clean(metrics[0].url)
  console.log(
    "[vitals]",
    url,
    metrics.map((m: Metric) => `${clean(m.name, 20)}=${Math.round(m.value * 1000) / 1000}${m.rating && m.rating !== "good" ? `(${clean(m.rating, 20)})` : ""}`).join(" ")
  )
  return new NextResponse(null, { status: 204 })
}
