import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/chejeok-hippo",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
