import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 builds a static copy for previewing outside Vercel.
const preview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = preview
  ? { output: "export", images: { unoptimized: true }, trailingSlash: true }
  : {
      // one address for the site: www permanently redirects to the bare domain (the canonical one)
      redirects: async () => [
        {
          source: "/:path*",
          has: [{ type: "host", value: "www.kutlukpromosyon.com" }],
          destination: "https://kutlukpromosyon.com/:path*",
          permanent: true,
        },
      ],
    };

export default nextConfig;
