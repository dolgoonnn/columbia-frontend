/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'columbia.dreamon.mn',
        pathname: '/wp-content/uploads/**',
      },
    ],
    formats: ['image/webp'],
    qualities: [75, 80, 90, 100],
  },
};

export default nextConfig;
