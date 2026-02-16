import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/x86",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
