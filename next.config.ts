import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ['about', 'projects', 'experience', 'skills', 'education', 'contact'].map((id) => ({
      source: '/' + id,
      destination: '/#' + id,
      permanent: true,
    }));
  },
  devIndicators: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    qualities: [75, 100],
  },
};

export default nextConfig;
