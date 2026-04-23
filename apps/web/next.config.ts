import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@my-app/schemas"],
};

export default nextConfig;
