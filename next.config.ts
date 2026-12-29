import type { NextConfig } from "next";

// A área do cliente tem uma regra mais rígida, criada a cada visita em proxy.ts.
const regraPublica = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://avatars.githubusercontent.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/((?!cliente(?:/|$)).*)", headers: [{ key: "Content-Security-Policy", value: regraPublica }] },
      {
        source: "/cliente/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
