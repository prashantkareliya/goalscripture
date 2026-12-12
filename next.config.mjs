/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // The Portfolio and Journal pages were removed; send old links somewhere
  // useful. Temporary (307) so these paths can be reused later.
  redirects() {
    return [
      { source: "/portfolio/:path*", destination: "/services", permanent: false },
      { source: "/blog/:path*", destination: "/about", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;