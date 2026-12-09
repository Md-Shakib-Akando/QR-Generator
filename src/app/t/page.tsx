import type { Metadata } from "next";
import { SharedText } from "@/components/view/SharedText";

export const metadata: Metadata = {
  title: "Message",
  robots: { index: false, follow: false },
};

// Text QR codes open here: /t#<encoded text>. Just the card — no site chrome.
export default function TextPage() {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden px-5 py-12">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-soft/50 via-background to-background" />
      <div
        aria-hidden
        className="animate-glow absolute top-[18%] left-1/2 -z-10 size-[30rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[110px] dark:bg-primary/15"
      />
      <div
        aria-hidden
        className="animate-glow absolute right-[-8rem] bottom-[-6rem] -z-10 size-[22rem] rounded-full bg-emerald-300/30 blur-[100px] [animation-delay:-3s] dark:bg-emerald-500/10"
      />
      <div className="w-full max-w-md">
        <SharedText />
      </div>
    </main>
  );
}
