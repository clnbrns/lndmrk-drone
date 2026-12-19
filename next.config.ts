import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images in /public are pre-compressed (max 2000px wide), so skip Vercel's image
  // optimizer: it counted against the Hobby plan's 300k Image Optimization cache reads.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent clickjacking — site must not be embedded in iframes
          { key: 'X-Frame-Options', value: 'DENY' },
          // Prevent MIME-type sniffing
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Don't send full URL in Referer headers to third parties
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Restrict browser features accessed by third-party scripts
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Content-Security-Policy is set by middleware.ts (nonce-based, per-request).
          // Do NOT add a static CSP header here — it would duplicate / override the nonce header.
        ],
      },
    ];
  },
};

export default nextConfig;
