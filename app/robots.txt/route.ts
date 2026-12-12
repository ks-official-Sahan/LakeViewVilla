import { SITE_URL } from "@/data/site";

// A route handler instead of app/robots.ts, because Next's robots metadata
// type cannot emit Content-Signal lines (https://contentsignals.org).
// We want to be found, quoted and learned from by search engines and AI
// assistants, so all three signals are "yes".
const CONTENT_SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";

const NAMED_BOTS = [
  // search engines
  "Googlebot", "Bingbot", "Slurp", "DuckDuckBot", "Baiduspider", "YandexBot",
  // AI crawlers and assistants
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "Google-Extended",
  "PerplexityBot", "Perplexity-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "Applebot", "Applebot-Extended", "Bytespider", "cohere-ai", "CCBot",
  "Omgilibot", "Omgili",
  // social previews
  "Twitterbot", "facebookexternalhit", "LinkedInBot", "Pinterestbot",
];

export function GET() {
  const body = [
    // One group: a bot named in its own group ignores the * group, so separate
    // groups would drop the Content-Signal and the /api/ rule for named bots.
    // Disallow comes first for parsers that take the first matching rule.
    [...NAMED_BOTS, "*"].map((bot) => `User-Agent: ${bot}`).join("\n") +
      `\n${CONTENT_SIGNAL}\nDisallow: /api/\nAllow: /\n`,
    `Host: ${SITE_URL}\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  ].join("\n");

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
