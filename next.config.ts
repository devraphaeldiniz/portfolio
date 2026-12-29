import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Um PDF de até 4 MB, mais a folga do formulário. A Vercel aceita no máximo 4,5 MB por envio.
  experimental: { serverActions: { bodySizeLimit: "4.3mb" } },
  async redirects() {
    return [
      { source: `/${encodeURIComponent("portfólio")}`, destination: "/portfolio", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/cliente/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
