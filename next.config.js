/** @type {import('next').NextConfig} */
const basePath = '/rinas-dilfa';

const nextConfig = {
  reactStrictMode: true,
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
