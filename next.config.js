/** @type {import('next').NextConfig} */

// Every browser request goes to this app's own /api/* path and is rewritten
// server-side to the deskphone backend. That keeps the backend URL out of the
// browser, avoids CORS entirely, and means an http backend can be called from
// an https page without mixed-content errors.
//
// NOTE: rewrites() is evaluated at BUILD time, so API_URL must be present in
// the build environment (on Vercel: set it for Production/Preview, then
// redeploy — changing it without a rebuild has no effect).
const apiUrl =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8080";

const nextConfig = {
  // Lets a second dev server (e.g. one pointed at a local backend) run beside
  // the default one without the two fighting over the same .next folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiUrl}/api/:path*` }];
  },
};

module.exports = nextConfig;
