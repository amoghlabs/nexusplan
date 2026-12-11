/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
    const apiUrl = (configuredApiUrl || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000" : ""))
      .replace(/\/+$/, "");
    if (!apiUrl) return [];

    return [
      {
        source: '/api/:path*',
        destination: `${apiUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;


