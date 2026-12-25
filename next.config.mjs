import bundleAnalyzer from "@next/bundle-analyzer";
import { WIDTHS } from "./lib/image-loader.mjs";
/** @type {import('next').NextConfig} */

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const dev = process.env.NODE_ENV !== "production";

// Content-Security-Policy. Pages are static, so inline scripts cannot carry a nonce and
// 'unsafe-inline' stays; the policy still blocks unknown script hosts, plugins, framing
// and form posts elsewhere. A new analytics tag in GTM needs its host added here.
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  // The portfolio (sahansachintha.com) shows this site in a click-to-load live preview.
  "frame-ancestors 'self' https://sahansachintha.com https://sahansachintha.vercel.app https://sahansac.vercel.app https://sahans.vercel.app",
  "form-action 'self'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "media-src 'self' blob: https://lakeviewtangalle.com",
  "worker-src 'self' blob:",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://*.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://connect.facebook.net https://va.vercel-scripts.com https://googleads.g.doubleclick.net https://www.googleadservices.com`,
  // Any https host: Google Analytics reports to www.google.<country> for each visitor's country,
  // and a policy cannot name every one. Script hosts stay listed, which is what stops foreign code.
  `connect-src 'self' https:${dev ? " ws:" : ""}`,
  "frame-src https://www.google.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com",
].join("; ");

// Sent with every response.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), fullscreen=(self)" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: CSP },
];

const nextConfig = {
  reactStrictMode: true,
  compress: true,
  generateEtags: true,
  poweredByHeader: false,

  // Next.js 16 performance features
  cacheComponents: true,
  reactCompiler: true,

  typescript: { ignoreBuildErrors: false },

  // A stray lockfile in the parent folder otherwise makes Next resolve
  // packages (tailwindcss) from there.
  turbopack: { root: import.meta.dirname },

  skipTrailingSlashRedirect: true,
  images: {
    // Vercel's resizer is metered (its quota ran out and answered 402), so photos are resized at build.
    loader: "custom",
    loaderFile: "./lib/image-loader.mjs",
    deviceSizes: WIDTHS,
    imageSizes: [256],
    // Photos change only by a new file name, so the CDN keeps each resized copy for 31 days.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        // port: "",
        // pathname: "/dbme0nn1m/**",
      },
      { protocol: "https", hostname: "*.booking.com" },
      { protocol: "https", hostname: "lakeviewtangalle.com" },
      { protocol: "https", hostname: "cf.bstatic.com" },
      { protocol: "https", hostname: "r-xx.bstatic.com" },
      { protocol: "https", hostname: "a0.muscache.com" },
      { protocol: "https", hostname: "www.tripadvisor.com" },
      { protocol: "https", hostname: "www.instagram.com" },
      { protocol: "https", hostname: "connect.facebook.net" },
      { protocol: "https", hostname: "*.ggpht.com" },
      { protocol: "https", hostname: "maps.gstatic.com" },
      { protocol: "https", hostname: "maps.googleapis.com" },
    ],
  },

  // The CV lives on the portfolio, one copy for every site.
  async redirects() {
    return [
      { source: "/developer/cv", destination: "https://sahansachintha.vercel.app/cv", permanent: true },
      // The hero video this page showed no longer exists.
      { source: "/watch/hero", destination: "/", permanent: true },
    ];
  },

  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Photos and icons in public/. shortcut: file names carry no hash, so a replaced
        // file under the same name stays cached for a day; rename the file to change it at once.
        source: "/:dir(villa|images|w)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      },
      {
        // Machine-readable resources, for agent discovery (RFC 8288).
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</sitemap.xml>; rel="sitemap"; type="application/xml"',
              '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
            ].join(", "),
          },
        ],
      },
    ];
  },

  modularizeImports: {
    "lucide-react": {
      transform: "lucide-react/dist/esm/icons/{{kebabCase member}}",
      preventFullImport: true,
    },
  },

  // Dev performance tuning
  onDemandEntries: {
    // Keep pages in memory for longer (1 minute)
    maxInactiveAge: 60 * 1000,
    // Keep more pages in the buffer
    pagesBufferLength: 5,
  },

  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "@vercel/analytics",
      "lenis",
      "@tabler/icons-react",
      "clsx",
      "tailwind-merge",
    ],

    // Use Lightning CSS for faster minification
    useLightningcss: true,

    // Client-side router cache tuning (Next.js 15+)
    staleTimes: {
      dynamic: 30,
      static: 180,
    },

    // Turbopack file system cache (dev + build)
    turbopackFileSystemCacheForDev: true,
    // Off for builds: a restored cache shipped a stylesheet without globals.css to production (2026-12-02).
    turbopackFileSystemCacheForBuild: false,
  },
};

export default withBundleAnalyzer(nextConfig);
