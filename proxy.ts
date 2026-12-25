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
  // The header condition keeps this file from running (and being billed) for browsers.
  // The articles are named one by one: a matcher must be written out, it cannot read data/articles.ts.
  matcher: [
    { source: "/", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/stays", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/faq", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/visit", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/guides", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/guides/:slug", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/villas-in-tangalle", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/getting-to-tangalle", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/best-time-to-visit-tangalle", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/tangalle-itinerary-3-days", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/tangalle-with-kids", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
    { source: "/blog", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }] },
  ],
};
