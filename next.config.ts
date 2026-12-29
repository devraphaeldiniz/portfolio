import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: `/${encodeURIComponent("portfólio")}`, destination: "/portfolio", permanent: true },
    ];
  },
};

export default nextConfig;
