import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let other devices on the local network (e.g. a phone opening
  // http://192.168.x.x:3000) load the dev server's scripts. Without this,
  // Next blocks them and the page never becomes interactive. Dev-only.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
