import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // English pages live in app/[lang] but keep their unprefixed URLs.
  async redirects() {
    return [{ source: "/en/:path*", destination: "/:path*", permanent: false }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        {
          source: "/:page(about|book|contact|membership|stations|tournaments)",
          destination: "/en/:page",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
