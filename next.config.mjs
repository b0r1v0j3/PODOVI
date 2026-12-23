/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'nnjmrfwepylrheykalik.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/product-images/**',
      },
      {
        protocol: 'https',
        hostname: 'media.tarkett-image.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.gerflor.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'romus.rs',
        port: '',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'www.alpod.rs',
        port: '',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'www.podovi.online',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'podovi.online',
        port: '',
        pathname: '/images/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  // PDF-ovi koji se otvaraju samo preko direktnog linka; ne linkovati ih sa sajta (AGENTS.md, 23.12.2026)
  async rewrites() {
    return [
      {
        source: '/tehnicki-listovi/:fajl',
        destination:
          'https://nnjmrfwepylrheykalik.supabase.co/storage/v1/object/public/product-documents/tehnicki-listovi/:fajl',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/tehnicki-listovi/:fajl',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
