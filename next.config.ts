import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/blog", destination: "/times", permanent: true },
      { source: "/studio", destination: "/admin", permanent: true },
      { source: "/studio/:path*", destination: "/admin", permanent: true },
      { source: "/times/admin", destination: "/admin", permanent: true },
    ];
  },
};

export default withPayload(nextConfig);
