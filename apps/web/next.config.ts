import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared workspace packages are TypeScript source, so Next.js must compile them.
  transpilePackages: ["@daily-outfits/core", "@daily-outfits/ui"],
  turbopack: {
    // The shared components are written with React Native.
    // On the website, react-native-web draws them as normal HTML.
    resolveAlias: {
      "react-native": "react-native-web",
    },
    resolveExtensions: [
      ".web.tsx",
      ".web.ts",
      ".web.js",
      ".tsx",
      ".ts",
      ".jsx",
      ".js",
      ".mjs",
      ".json",
    ],
  },
};

export default nextConfig;
