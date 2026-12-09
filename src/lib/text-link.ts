// Text QR codes hold `https://<site>/t#<base64url(utf-8 text)>`.
// Everything after `#` stays in the browser — it is never sent to the server,
// so no database is needed and the code never expires.

export function encodeTextHash(text: string): string {
  let bin = "";
  for (const byte of new TextEncoder().encode(text)) bin += String.fromCharCode(byte);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeTextHash(hash: string): string | null {
  const raw = hash.replace(/^#/, "");
  if (!raw || !/^[A-Za-z0-9_-]+$/.test(raw)) return null;
  try {
    const bin = atob(raw.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes) || null;
  } catch {
    return null;
  }
}

export function textCardUrl(origin: string, text: string) {
  return `${origin.replace(/\/+$/, "")}/t#${encodeTextHash(text)}`;
}
