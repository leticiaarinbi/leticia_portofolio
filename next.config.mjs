/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['lucide-react'],
  images: {
    unoptimized: true
  },
  webpack: (config) => {
    // Disable persistent filesystem pack cache in OneDrive on Windows
    // This prevents EINVAL readlink / file locking errors caused by OneDrive sync
    config.cache = false;
    return config;
  }
};

export default nextConfig;
