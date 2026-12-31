import type { NextConfig } from "next";

/**
 * Static export so the app can be hosted on GitHub Pages / any static host.
 * Set NEXT_PUBLIC_BASE_PATH=/monji-dzad when deploying to a project sub-path
 * (e.g. https://<user>.github.io/monji-dzad/). Leave empty for a root domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
