// What the browser may load. Payments need Razorpay and PayPal (Venmo is part of PayPal's script).
// Next.js puts small scripts inside the page, so 'unsafe-inline' has to stay while pages are built in advance.
// form-action is left open to https because card payments can pass through the buyer's own bank.
const dev = process.env.NODE_ENV === "development";
const PAYPAL = "https://*.paypal.com https://*.paypalobjects.com https://*.venmo.com";
const RAZORPAY = "https://*.razorpay.com";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} ${RAZORPAY} ${PAYPAL}`,
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "media-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""} ${RAZORPAY} ${PAYPAL}`,
  `frame-src 'self' ${RAZORPAY} ${PAYPAL}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https:",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The site uses plain <img> tags, so the image resizer (a common target) is switched off.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
