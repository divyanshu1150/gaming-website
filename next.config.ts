import type { NextConfig } from "next";

// Fully static export for Cloudflare Pages: `next build` writes the site to out/.
// No server runtime, so no image optimiser, middleware, or route handlers.
const nextConfig: NextConfig = {
  output: "export",
  experimental: { prefetchInlining: true },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
