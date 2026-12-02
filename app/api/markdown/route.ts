import type { NextRequest } from "next/server";
import { markdownFor } from "@/lib/markdown";

// Reached through proxy.ts when a client sends "Accept: text/markdown".
export async function GET(req: NextRequest) {
  const path = req.headers.get("x-markdown-path");
  if (!path) return new Response("Not found", { status: 404 });

  // The homepage's markdown is llms.txt, which is already written for agents.
  const body =
    path === "/"
      ? await fetch(new URL("/llms.txt", req.nextUrl.origin)).then((r) =>
          r.ok ? r.text() : null
        )
      : markdownFor(path);

  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      vary: "Accept",
      "cache-control": "public, max-age=3600",
    },
  });
}
