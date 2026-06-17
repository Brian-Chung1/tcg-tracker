import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.optcgapi.com",
      },
    ],
  },
};

export default nextConfig;
