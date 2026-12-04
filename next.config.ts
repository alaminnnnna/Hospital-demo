import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/demo.html" },
        { source: "/treatments", destination: "/demo.html" },
        { source: "/visit", destination: "/demo.html" },
        { source: "/doctor", destination: "/demo.html" },
        { source: "/book", destination: "/demo.html" },
        { source: "/about", destination: "/demo.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
