/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    // Vercel's free plan caps monthly image-optimization requests; once
    // exceeded, every new image 402s. Serve images as-is (Cloudinary and
    // postimg.cc already handle their own sizing/CDN) to avoid that limit.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/v0/b/**',
      },
      {
        protocol: 'https',
        hostname: 'i.postimg.cc',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Category pages are ISR, but filtered/paginated views depend on the query
  // string. Send those to a dynamic twin route so the default view stays
  // cacheable. Rewrites run in Vercel's router, not in a function.
  async rewrites() {
    return {
      beforeFiles: ['q', 'sort', 'page'].map((key) => ({
        source: '/categoria/:slug',
        has: [{ type: 'query', key }],
        destination: '/categoria/:slug/filtros',
      })),
    }
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '*.vercel.app'],
      bodySizeLimit: '8mb',
    },
  },
}

module.exports = nextConfig
