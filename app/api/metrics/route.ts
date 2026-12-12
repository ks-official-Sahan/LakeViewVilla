import { type NextRequest, NextResponse } from "next/server"

type Metric = { name: string; value: number; rating?: string; url?: string }

const isMetric = (m: unknown): m is Metric =>
  !!m && typeof (m as Metric).name === "string" && typeof (m as Metric).value === "number"

// Web-vitals from components/analytics/web-vitals.tsx (one batch per page view: { metrics: [...] }),
// or an error report from app/global-error.tsx ({ type: "global-error", ... }).
export async function POST(request: NextRequest) {
  let body: any
  try {
    body = await request.json()
  } catch {
    return new NextResponse(null, { status: 400 })
  }

  if (body?.type === "global-error") {
    console.log("[global-error]", JSON.stringify({ message: String(body.message ?? "").slice(0, 500), url: body.url, digest: body.digest }))
    return new NextResponse(null, { status: 204 })
  }

  // A single metric is still accepted from older pages that are open in someone's tab.
  const metrics = (Array.isArray(body?.metrics) ? body.metrics : [body]).filter(isMetric).slice(0, 10)
  if (!metrics.length) return new NextResponse(null, { status: 400 })

  // One line per page view, readable in the host's runtime logs (Vercel: Logs, filter "[vitals]").
  const url = metrics[0].url
  console.log(
    "[vitals]",
    url,
    metrics.map((m: Metric) => `${m.name}=${Math.round(m.value * 1000) / 1000}${m.rating && m.rating !== "good" ? `(${m.rating})` : ""}`).join(" ")
  )
  return new NextResponse(null, { status: 204 })
}
