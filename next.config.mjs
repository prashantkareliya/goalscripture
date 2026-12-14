/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide the Next.js DevTools button ("N") shown in development. Errors still
  // appear when they happen. Has no effect on the production site.
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  // The Journal pages were removed; send old links somewhere useful.
  // Temporary (307) so the path can be reused later.
  redirects() {
    return [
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