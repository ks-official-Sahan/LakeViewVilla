import { NextResponse } from "next/server";
import { getGitHub } from "@/lib/github";

export async function GET() {
  const data = await getGitHub();
  return NextResponse.json(data, {
    headers: data.error
      ? {}
      : { "cache-control": "public, s-maxage=60, stale-while-revalidate=600" },
  });
}
