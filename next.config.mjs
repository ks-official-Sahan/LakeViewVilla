import bundleAnalyzer from "@next/bundle-analyzer";
/** @type {import('next').NextConfig} */

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Sent with every response. No Content-Security-Policy yet: one that allows the
// analytics in use (GTM, Clarity, Vercel) has to be written and tested first.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), fullscreen=(self)" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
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
    // unoptimized: false,
    // formats: ["image/avif", "image/webp"],
    // deviceSizes: [360, 414, 640, 768, 1024, 1280, 1440, 1536, 1920],
    // imageSizes: [16, 24, 32, 48, 64, 96, 128, 256],
    // minimumCacheTTL: 31536000,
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

  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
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
    turbopackFileSystemCacheForBuild: true,
  },
};

export default withBundleAnalyzer(nextConfig);
