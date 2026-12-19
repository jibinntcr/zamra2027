/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    localPatterns: [{ pathname: "/img/**", search: "" }],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840],
    qualities: [75, 85, 90, 92, 95, 100],
    minimumCacheTTL: 31536000
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"]
  },
  htmlLimitedBots: /.*/,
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
