/**
 * Next.js config with next-intl request wiring.
 */
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  cacheComponents: true,
  images: { unoptimized: true },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  /** The "how it works" chapter was renamed to "solutions"; keep old links alive. */
  async redirects() {
    const globalUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL!);
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ("www." + globalUrl.hostname).replaceAll(".", "\\.") }],
        destination: globalUrl.origin + "/:path*",
        permanent: true,
      },
      { source: "/:locale(zh|en|ja|ko)/how-it-works", destination: "/:locale/solutions", permanent: true },
      { source: "/how-it-works", destination: "/solutions", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
