/** @type {import('next').NextConfig} */
const backendUrl = (process.env.BACKEND_INTERNAL_URL || 'http://127.0.0.1:5000').replace(/\/$/, '');

const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    // Proxy /api/* through Next.js so requests work identically on
    // localhost, 127.0.0.1, and LAN IPs (e.g. 192.168.1.3:3000) with zero CORS issues.
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
