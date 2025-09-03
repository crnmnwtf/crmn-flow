import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: false, // Enable TypeScript build errors
  },
  // 启用 React Strict Mode for better React practices
  reactStrictMode: true,
  webpack: (config, { dev }) => {
    if (dev) {
      // 禁用 webpack 的热模块替换
      config.watchOptions = {
        ignored: ['**/*'], // 忽略所有文件变化
      };
    }
    return config;
  },
  eslint: {
    // Enable ESLint errors during builds
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
