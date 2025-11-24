import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@sanity/ui", "styled-components"],
  compiler: {
    styledComponents: true,
  },
  async redirects() {
    return [
      {
        source: "/studio",
        destination: "/structure",
        permanent: false,
      },
      {
        source: "/studio/:path*",
        destination: "/structure/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
