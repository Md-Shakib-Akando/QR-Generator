import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { QrPattern } from "@/components/qr-pattern";
import { buttonClass } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="px-5 py-24 sm:py-32">
      <div className="reveal relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#0b0f14] px-6 py-16 text-center text-white ring-1 ring-white/10 sm:px-12 sm:py-24">
        <div className="animate-aurora absolute -top-32 -left-20 -z-10 size-96 rounded-full bg-emerald-500/30 blur-[100px]" />
        <div
          className="animate-aurora absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full bg-sky-500/20 blur-[110px]"
          style={{ animationDelay: "-8s" }}
        />
        <div className="bg-grid absolute inset-0 -z-10 opacity-60 [--grid:oklch(1_0_0/0.06)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <QrPattern className="animate-float absolute top-10 left-10 -z-10 hidden size-24 -rotate-12 text-white/10 md:block" />
        <QrPattern className="animate-float absolute right-12 bottom-10 -z-10 hidden size-28 rotate-12 text-white/10 md:block [animation-delay:-3s]" />

        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
          Your next QR code is one click away
        </h2>
        <p className="mx-auto mt-5 max-w-md text-white/65 sm:text-lg">
          No sign‑up, no watermark, no expiry. Create it, download it, share it.
        </p>
        <a href="#create" className={buttonClass("primary", "lg", "btn-shine mt-9")}>
          Create a QR code <ArrowRight />
        </a>
      </div>
    </section>
  );
}

const LINKS = [
  { href: "#create", label: "Create QR code" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Free QR codes for links and text. Made in your browser, built to last.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-muted-foreground transition hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {SITE_NAME}. All rights reserved.</p>
          <p>Made by Shakib Akando</p>
        </div>
      </div>
    </footer>
  );
}
