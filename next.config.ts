// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // Keep default Next.js 16 Turbopack configuration
// };

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/upfsda-compliance",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

