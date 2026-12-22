import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared workspace packages are TypeScript source, so Next.js must compile them.
  transpilePackages: ["@daily-outfits/core", "@daily-outfits/ui"],
};

export default nextConfig;
