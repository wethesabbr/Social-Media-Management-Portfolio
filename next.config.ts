import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The graphics had their own page for a short while.
  redirects: async () => [{ source: "/graphics", destination: "/projects/carousels", permanent: false }],
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
