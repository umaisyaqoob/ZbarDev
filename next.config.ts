// next.config.ts
import type { NextConfig } from "next";
import createNextPWA from "@ducanh2912/next-pwa";

// ✅ withPWA wrapper
const withPWA = createNextPWA({
  dest: "public", // service worker aur manifest yahin generate honge
  register: true,
  disable: process.env.NODE_ENV === "development", // dev mode mei PWA disable
});

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default withPWA(nextConfig);
