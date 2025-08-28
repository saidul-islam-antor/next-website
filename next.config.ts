// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["i.ibb.co"], // ✅ not i.ibb.co.com
  },
};

export default nextConfig;
