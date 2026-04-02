import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // semua hostname
        pathname: "/**", // semua path
      },
    ],
  },
};

export default nextConfig;
