import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // the 404 page is the same for all languages, so it lives outside of them
  experimental: { globalNotFound: true },

  // one address for the site: www permanently redirects to the bare domain (the canonical one)
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: "www.kutlukpromosyon.com" }],
      destination: "https://kutlukpromosyon.com/:path*",
      permanent: true,
    },
  ],

  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
      ],
    },
    // these never change under the same name
    { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/:dir(img|videos)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
  ],
};

export default nextConfig;
