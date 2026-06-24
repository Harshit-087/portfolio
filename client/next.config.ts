import type { NextConfig } from "next";

const nextConfig: NextConfig = {
<<<<<<< HEAD
  /* config options here */
=======
  transpilePackages: ["three"],
>>>>>>> feature/skills-ui
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'devlog-7k6w.vercel.app',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'social-mediapro.vercel.app',
        port: '',
        pathname: '/**',
      }, {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/**',
      },
    ]
  }
};

export default nextConfig;
