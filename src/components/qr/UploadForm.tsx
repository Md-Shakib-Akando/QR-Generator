"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck, Globe, Link2, Loader2, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textCardUrl } from "@/lib/text-link";
import { cn, normalizeUrl } from "@/lib/utils";
import { makeQr } from "./qr-utils";
import type { CreatedQr, QrKind } from "./types";

const TABS: { id: QrKind; label: string; hint: string; icon: typeof Link2 }[] = [
  { id: "URL", label: "Website link", hint: "Opens a website", icon: Globe },
  { id: "TEXT", label: "Text message", hint: "Shows a message card", icon: MessageSquareText },
];

function StepLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
      <span className="flex size-5 items-center justify-center rounded-full bg-muted font-mono text-[10px] text-foreground">
        {n}
      </span>
      {children}
    </p>
  );
}
const MAX_TEXT = 2000;

function isWebUrl(value: string) {
  try {
    const u = new URL(value);
    return (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

const inputClass =
  "w-full rounded-xl border bg-card text-[15px] shadow-xs transition outline-none placeholder:text-muted-foreground/70 hover:border-foreground/20 focus:border-primary focus:ring-4 focus:ring-primary/15";

export function UploadForm({ onCreated }: { onCreated: (qr: CreatedQr) => void }) {
  const [tab, setTab] = useState<QrKind>("URL");
  const [link, setLink] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    const empty = tab === "URL" ? !link.trim() : !text.trim();
    if (empty) {
      setError(tab === "URL" ? "Please enter a website link first." : "Please write a message first.");
      return;
    }
    setError(null);
    setBusy(true);
    try {
      if (tab === "URL") {
        const url = normalizeUrl(link);
        if (!isWebUrl(url)) throw new Error("Please enter a valid website link, like example.com");
        setLink(url);
        onCreated({ kind: "URL", payload: url, ...(await makeQr(url)) });
      } else {
        // The text travels inside the link (after #), so scanning opens a card
        // without anything being stored on a server.
        const origin = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
        const cardUrl = textCardUrl(origin, text.trim());
        onCreated({ kind: "TEXT", payload: cardUrl, ...(await makeQr(cardUrl)) });
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-5">
      <div className="space-y-3">
        <StepLabel n={1}>Choose type</StepLabel>
        <div role="tablist" aria-label="Content type" className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {TABS.map(({ id, label, hint, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(id);
                  setError(null);
                }}
                className={cn(
                  "relative flex flex-col items-start gap-2.5 rounded-xl border bg-card p-3 text-left transition sm:flex-row sm:items-center sm:gap-3",
                  active
                    ? "border-primary shadow-sm ring-4 ring-primary/10"
                    : "hover:border-foreground/20 hover:bg-muted/50",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg transition",
                    active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  <Icon className="size-[18px]" />
                </span>
                <span className="min-w-0 pr-4">
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="block text-xs text-muted-foreground">{hint}</span>
                </span>
                {active && <CircleCheck className="absolute top-2 right-2 size-4 text-primary" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 space-y-3">
        {tab === "URL" ? (
          <div className="space-y-2">
            <label htmlFor="qr-link" className="block">
              <StepLabel n={2}>Enter the link</StepLabel>
            </label>
            <div className="relative">
              <Link2 className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="qr-link"
                type="text"
                inputMode="url"
                autoComplete="url"
                placeholder="https://example.com"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className={cn(inputClass, "h-12 pr-4 pl-10")}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Scanning opens this website directly. The link goes straight into the QR code.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="qr-text">
                <StepLabel n={2}>Write your message</StepLabel>
              </label>
              <span className="text-xs text-muted-foreground tabular-nums">
                {text.length}/{MAX_TEXT}
              </span>
            </div>
            <textarea
              id="qr-text"
              rows={5}
              maxLength={MAX_TEXT}
              placeholder="Wi-Fi password, a note, contact details, menu…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className={cn(inputClass, "resize-none px-4 py-3 leading-relaxed")}
            />
            <p className="text-xs text-muted-foreground">
              Scanning opens a card with this text. It lives inside the QR code — nothing is stored on a server.
            </p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={busy} className="btn-shine w-full">
        {busy ? (
          <>
            <Loader2 className="animate-spin" /> Generating…
          </>
        ) : (
          <>
            Generate QR code <ArrowRight />
          </>
        )}
      </Button>
    </form>
  );
}
