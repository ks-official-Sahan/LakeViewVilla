import { llmsTxt } from "@/lib/markdown";

// Built from the Villa facts, so it cannot drift from the pages.
export const GET = () =>
  new Response(llmsTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } });
