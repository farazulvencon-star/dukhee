/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["mysql2"],
  // রিভিউয়ের প্রমাণ (ছবি/ভিডিও) সার্ভার অ্যাকশনে আসে — মোট সর্বোচ্চ ৪০MB (actions.ts-এ যাচাই)
  experimental: { serverActions: { bodySizeLimit: "42mb" } },
};

export default nextConfig;
