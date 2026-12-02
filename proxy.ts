import { NextResponse, type NextRequest } from "next/server";

// Markdown for agents: a request that asks for text/markdown gets a markdown
// version of the page; browsers keep getting HTML.
export function proxy(req: NextRequest) {
  if (!(req.headers.get("accept") ?? "").includes("text/markdown")) return;
  // The page path travels in a request header: after a rewrite the route
  // handler still sees the original URL, so a query parameter would be lost.
  const headers = new Headers(req.headers);
  headers.set("x-markdown-path", req.nextUrl.pathname);
  const url = req.nextUrl.clone();
  url.pathname = "/api/markdown";
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  matcher: ["/", "/stays", "/faq", "/visit", "/guides", "/guides/:slug"],
};
