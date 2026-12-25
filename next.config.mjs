/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Rattle Road is public now, so its early access page goes to the game page.
  // ZimDrive was scrapped; send its old URLs to Rattle Road.
  async redirects() {
    return [
      { source: "/rattleroad/early-access", destination: "/rattleroad", permanent: true },
      { source: "/zimdrive", destination: "/rattleroad", permanent: true },
      { source: "/zimdrive/:path*", destination: "/rattleroad", permanent: true },
    ];
  },
}

export default nextConfig
