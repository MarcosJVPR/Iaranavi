import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Old static URLs keep working.
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/visor-360.html", destination: "/visor-360", permanent: true },
    ];
  },
};

export default nextConfig;
