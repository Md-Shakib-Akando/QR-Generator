export const SITE_NAME = "Your QR";
export const SITE_TAGLINE = "QR codes for links and text";

/** Public base URL (used for metadata). Text QR links use the page origin when unset. */
export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";
}
