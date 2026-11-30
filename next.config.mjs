/** @type {import('next').NextConfig} */
const nextConfig = {
  // SSR so route handlers and server components read the backend env vars per request.
  reactStrictMode: true,

  // This app backs the custom domain integ tests on an aws.dev domain, which AppSec requires to sit
  // behind Midway. Nobody uses the site, so every path (pages, API routes and assets) redirects to
  // Midway server-side and no content is ever served.
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://midway-auth.amazon.com",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
