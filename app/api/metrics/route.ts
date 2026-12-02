import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate metric data
    // Either a web-vitals metric or an error report from app/global-error.tsx.
    if (body.type !== "global-error" && (!body.name || typeof body.value !== "number")) {
      return NextResponse.json({ error: "Invalid metric data" }, { status: 400 })
    }

    // One line per report, readable in the host's runtime logs (Vercel: Logs, filter "[metric]").
    console.log(
      "[metric]",
      JSON.stringify({ name: body.name, value: body.value, rating: body.rating, url: body.url, type: body.type, message: body.message })
    )

    return NextResponse.json(
      { success: true },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to process metric" }, { status: 500 })
  }
}
