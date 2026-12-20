/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    localPatterns: [{ pathname: "/img/**", search: "" }],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    imageSizes: [64, 128, 256, 384],
    qualities: [75, 85, 90, 92, 95, 100],
    minimumCacheTTL: 31536000
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"]
  },
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        source: "/brand/posters/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable"
          }
        ]
      }
    ];
  },
  async redirects() {
    return [
      { source: "/brand/index.html", destination: "/brand", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/facilities.html", destination: "/venue", permanent: true },
      { source: "/venue.html", destination: "/venue", permanent: true },
      { source: "/events.html", destination: "/events", permanent: true },
      { source: "/rooms.html", destination: "/rooms", permanent: true },
      { source: "/gallery.html", destination: "/gallery", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true }
    ];
  }
};

export default nextConfig;
