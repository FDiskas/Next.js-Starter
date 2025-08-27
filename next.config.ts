import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,

  rewrites: async () => {
    return [
      {
        source: "/api/:path*",
        destination: "https://petstore3.swagger.io/api/v3/:path*",
      },
    ];
  },
};

export default nextConfig;
