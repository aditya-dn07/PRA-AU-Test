import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@sanity/ui", "styled-components", "react-icons"],
  compiler: {
    styledComponents: {
      displayName: true,
      ssr: true,
      // Filter out props that shouldn't be passed to DOM elements
      fileName: false,
    },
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
