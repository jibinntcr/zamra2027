/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"]
  },
  async rewrites() {
    return [
      { source: "/brand", destination: "/brand/index.html" }
    ];
  },
  async redirects() {
    return [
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
