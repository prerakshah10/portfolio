import type { NextConfig } from "next";

// Served from https://prerakshah10.github.io/portfolio/ (GitHub Pages project site).
// For a custom domain later: remove basePath and update SITE.url in content/site.ts.
const basePath = "/portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
