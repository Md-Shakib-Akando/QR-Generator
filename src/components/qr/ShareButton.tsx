"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle, Send, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copyText, isMobile, shareQr } from "./qr-utils";

type Props = { png: string; value: string; name: string };

export function ShareButtons({ png, value, name }: Props) {
  const [copied, setCopied] = useState(false);
  const mobile = isMobile();

  const flash = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 rounded-xl border bg-card p-1.5 pl-3">
        <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-muted-foreground">
          {value.replace(/^https?:\/\//, "")}
        </span>
        <Button
          size="sm"
          variant="ghost"
          onClick={async () => {
            await copyText(value);
            flash();
          }}
          aria-label="Copy link"
        >
          {copied ? <Check className="text-primary" /> : <Copy />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Button
          variant="outline"
          size="sm"
          className="h-9"
          onClick={async () => {
            if ((await shareQr(png, value, name)) === "copied") flash();
          }}
        >
          <Share2 /> Share
        </Button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(value)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border bg-card text-sm font-medium transition hover:bg-muted [&_svg]:size-4"
        >
          <MessageCircle /> WhatsApp
        </a>
        {mobile ? (
          <a
            href={`fb-messenger://share/?link=${encodeURIComponent(value)}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border bg-card text-sm font-medium transition hover:bg-muted [&_svg]:size-4"
          >
            <Send /> Messenger
          </a>
        ) : (
          <a
            href={`mailto:?subject=${encodeURIComponent("QR code")}&body=${encodeURIComponent(value)}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border bg-card text-sm font-medium transition hover:bg-muted [&_svg]:size-4"
          >
            <Send /> Email
          </a>
        )}
      </div>
    </div>
  );
}
