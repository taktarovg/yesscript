import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    domains: ["yesscript.ru"],
  },
  async redirects() {
    return [
      {
        source: "/policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/yesmedical",
        destination: "/services/medical",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
