import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  images: { localPatterns: [{ pathname: "/images/**", search: "" }] },
  async redirects() {
    return [{ source: "/es", destination: "/", permanent: true }];
  },
  async rewrites() {
    return [{ source: "/", destination: "/es" }];
  },
};

export default config;
