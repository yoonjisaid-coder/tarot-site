import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Render <title>, canonical, hreflang and Open Graph tags inside <head> for every visitor, Googlebot included.
  // By default metadata is streamed into <body> for user agents outside a short bot list, and Google ignores
  // rel=canonical outside <head>. Page metadata here is computed without slow I/O, so blocking costs nothing.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
