import QRCode, { type QRCodeRenderersOptions } from "qrcode";

// Dark-on-light with a quiet zone scans best — even in dark mode.
const BASE: QRCodeRenderersOptions = {
  margin: 2,
  errorCorrectionLevel: "M",
  color: { dark: "#0b0d12", light: "#ffffff" },
};

/** Encodes `data` (a URL or plain text) directly into the QR code. */
export async function makeQr(data: string) {
  try {
    const [png, svg] = await Promise.all([
      QRCode.toDataURL(data, { ...BASE, width: 1024 }),
      QRCode.toString(data, { ...BASE, type: "svg" }),
    ]);
    return { png, svg };
  } catch {
    throw new Error("This is too long to fit in a QR code. Please shorten it.");
  }
}

function triggerDownload(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function downloadPng(png: string, name: string) {
  triggerDownload(png, `${name}.png`);
}

export function downloadSvg(svg: string, name: string) {
  const href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  triggerDownload(href, `${name}.svg`);
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}

/** Native share sheet on mobile (WhatsApp, Messenger…); copies the content on desktop. */
export async function shareQr(
  png: string,
  value: string,
  name: string,
): Promise<"shared" | "copied" | "cancelled"> {
  try {
    const blob = await (await fetch(png)).blob();
    const file = new File([blob], `${name}.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: "QR Code", text: value });
      return "shared";
    }
  } catch (err) {
    if ((err as Error).name === "AbortError") return "cancelled";
  }
  await copyText(value);
  return "copied";
}

export const isMobile = () =>
  typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
