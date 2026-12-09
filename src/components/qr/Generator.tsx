"use client";

import { useState } from "react";
import { Check, QrCode } from "lucide-react";
import { cn } from "@/lib/utils";
import { UploadForm } from "./UploadForm";
import { QrPreview } from "./QrPreview";
import type { CreatedQr } from "./types";

const STEPS = ["Content", "Generate", "Download"];

export function Generator() {
  const [qr, setQr] = useState<CreatedQr | null>(null);
  const [formKey, setFormKey] = useState(0);
  const current = qr ? 2 : 0;

  return (
    <div className="border-beam rounded-3xl">
      <div className="relative overflow-hidden rounded-3xl border bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-12px_rgb(0_0_0/0.10),0_40px_80px_-32px_rgb(0_0_0/0.14)] dark:shadow-2xl dark:shadow-black/40">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-foreground text-background">
              <QrCode className="size-[18px]" />
            </span>
            <div>
              <p className="text-sm font-semibold">QR code generator</p>
              <p className="text-xs text-muted-foreground">Free · No sign‑up · Never expires</p>
            </div>
          </div>
          <ol className="hidden items-center gap-1.5 text-xs font-medium sm:flex" aria-label="Progress">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-1.5">
                {i > 0 && <span className={cn("h-px w-5", i <= current ? "bg-primary" : "bg-border")} />}
                <span
                  aria-current={i === current ? "step" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition",
                    i < current && "text-primary",
                    i === current && "bg-foreground text-background",
                    i > current && "text-muted-foreground",
                  )}
                >
                  {i < current ? (
                    <Check className="size-3.5" />
                  ) : (
                    <span className="font-mono text-[11px] opacity-70">{i + 1}</span>
                  )}
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0 p-5 sm:p-7">
            <UploadForm key={formKey} onCreated={setQr} />
          </div>
          <div className="relative min-w-0 border-t bg-muted/50 p-5 sm:p-7 lg:border-t-0 lg:border-l">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
            />
            <div className="relative h-full">
              <QrPreview
                qr={qr}
                onReset={() => {
                  setQr(null);
                  setFormKey((k) => k + 1);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
