"use client";

import { Infinity, RotateCcw } from "lucide-react";
import { DownloadButtons } from "./DownloadButton";
import { ShareButtons } from "./ShareButton";
import type { CreatedQr } from "./types";
import { QrPattern } from "@/components/qr-pattern";

type Props = {
  qr: CreatedQr | null;
  onReset: () => void;
};

function PreviewLabel({ ready }: { ready: boolean }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
      <span className="relative flex size-2">
        {ready && <span className="animate-ping-soft absolute inset-0 rounded-full bg-primary" />}
        <span className={`relative size-2 rounded-full ${ready ? "bg-primary" : "bg-muted-foreground/40"}`} />
      </span>
      {ready ? "Ready to download" : "Preview"}
    </p>
  );
}

export function QrPreview({ qr, onReset }: Props) {
  if (!qr) {
    return (
      <div className="flex h-full flex-col">
        <PreviewLabel ready={false} />
        <div className="flex flex-1 flex-col items-center justify-center gap-6 py-6 text-center">
          <div className="relative w-full max-w-[210px]">
            {/* scanner corners */}
            <span className="absolute -top-2 -left-2 size-6 rounded-tl-xl border-t-2 border-l-2 border-primary" />
            <span className="absolute -top-2 -right-2 size-6 rounded-tr-xl border-t-2 border-r-2 border-primary" />
            <span className="absolute -bottom-2 -left-2 size-6 rounded-bl-xl border-b-2 border-l-2 border-primary" />
            <span className="absolute -right-2 -bottom-2 size-6 rounded-br-xl border-r-2 border-b-2 border-primary" />
            <div className="relative overflow-hidden rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border">
              <QrPattern className="w-full text-foreground/[0.14]" />
              <div className="animate-scan absolute inset-x-3 h-0.5 rounded-full bg-primary shadow-[0_0_14px_2px_var(--primary)]" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="font-semibold">Your QR code will appear here</p>
            <p className="text-sm text-muted-foreground">Choose a type, add your content and generate.</p>
          </div>
        </div>
      </div>
    );
  }

  const name = `qr-${qr.kind === "URL" ? "link" : "text"}`;

  return (
    <div key={qr.png} className="flex animate-fade-up flex-col gap-4">
      <PreviewLabel ready />
      <div className="mx-auto w-full max-w-[230px] rounded-2xl bg-white p-2 shadow-lg ring-1 shadow-black/10 ring-black/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr.png} alt="Your QR code" className="aspect-square w-full" />
      </div>
      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Infinity className="size-3.5" />
        {qr.kind === "URL" ? "Never expires · opens the website directly" : "Never expires · text is stored in the QR"}
      </div>
      <DownloadButtons png={qr.png} svg={qr.svg} name={name} />
      <ShareButtons png={qr.png} value={qr.payload} name={name} />
      <button
        type="button"
        onClick={onReset}
        className="mx-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <RotateCcw className="size-3.5" /> Create another
      </button>
    </div>
  );
}
