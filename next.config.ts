import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/brand", destination: "/story", permanent: true },
      { source: "/wholesale", destination: "/partnership", permanent: true },
    ];
  },
};

export default nextConfig;
