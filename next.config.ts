import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating Next.js dev indicator badge (local dev only).
  devIndicators: false,
  // Pin the root here, or a lockfile in a parent folder makes Next.js guess wrong.
  turbopack: { root: __dirname },
};

export default nextConfig;
