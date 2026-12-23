import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The CRM product was retired; keep old links and ads from hitting a 404.
    return [{ source: "/crm", destination: "/", permanent: false }];
  },
};

export default nextConfig;
