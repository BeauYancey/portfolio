import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    serverActions: {
      bodySizeLimit: '8kb',
    },
  },
}

export default nextConfig
