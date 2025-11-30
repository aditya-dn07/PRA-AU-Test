import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@sanity/ui", "styled-components"],
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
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
