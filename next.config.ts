import type { NextConfig } from "next";

/**
 * Static export: `npm run build` produces a plain `out/` folder that can be
 * uploaded to Cloudflare Pages, Netlify, GitHub Pages or any static host.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
