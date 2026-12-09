"use client";

import { useSyncExternalStore } from "react";
import { QrCode } from "lucide-react";
import { decodeTextHash } from "@/lib/text-link";
import { TextCard, TextCardSkeleton } from "./TextCard";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** Reads the text from the URL fragment (never sent to the server). */
export function SharedText() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => null);
  if (hash === null) return <TextCardSkeleton />;

  const text = decodeTextHash(hash);
  if (!text) {
    return (
      <div className="animate-card-in flex flex-col items-center rounded-[30px] border bg-card px-7 py-10 text-center shadow-xl">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <QrCode className="size-6" />
        </span>
        <h1 className="mt-4 text-lg font-semibold tracking-tight">This QR code can&apos;t be read</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          The message is missing or damaged. Try scanning it again.
        </p>
      </div>
    );
  }
  return <TextCard key={hash} text={text} />;
}
