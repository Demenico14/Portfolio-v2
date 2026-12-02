/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // ZimDrive was scrapped; send its old URLs to Rattle Road.
  async redirects() {
    return [
      { source: "/zimdrive", destination: "/rattleroad", permanent: true },
      { source: "/zimdrive/:path*", destination: "/rattleroad", permanent: true },
    ];
  },
}

export default nextConfig
