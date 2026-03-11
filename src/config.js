const envBase = process.env.REACT_APP_API_BASE?.trim();
// Fallback to same-origin API if env not set (useful on Vercel when a reverse-proxy is configured)
const browserOrigin =
  typeof window !== "undefined" ? window.location.origin : undefined;

export const API_BASE = envBase || browserOrigin || "http://localhost:8999";
