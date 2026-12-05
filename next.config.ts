import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/kanban",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
