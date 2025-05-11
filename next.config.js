/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: [],
    remotePatterns: [],
    unoptimized: true, // Set to true to disable image optimization which can help with local image issues
  },
}

module.exports = nextConfig
