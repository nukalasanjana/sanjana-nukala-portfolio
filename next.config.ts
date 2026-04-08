import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output as standalone for easy Docker / custom server deployment
  // output: "standalone",

  // Images: add your own domain once you have one
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
