import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The full-cycle case study used to live under an employer-named path.
    return [
      { source: "/work/hur-nusrat", destination: "/work/full-cycle-close", permanent: true },
    ];
  },
};

export default nextConfig;
