/**
 * Site ka asli web address (link preview ki image ke liye zaroori).
 * 1) Agar NEXT_PUBLIC_SITE_URL set hai to wohi
 * 2) Warna Vercel ka production address (Vercel khud deta hai)
 * 3) Warna local development
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");