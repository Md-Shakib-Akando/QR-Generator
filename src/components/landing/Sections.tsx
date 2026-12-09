import type { ReactNode } from "react";
import {
  Copy,
  Link2,
  Lock,
  Mail,
  MessageCircle,
  Quote,
  Send,
  Share2,
} from "lucide-react";
import { QrPattern } from "@/components/qr-pattern";

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-xs font-semibold text-primary shadow-xs">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">{title}</h2>
      <p className="mt-4 text-pretty text-muted-foreground sm:text-lg">{body}</p>
    </div>
  );
}

/* ── Features (bento) ─────────────────────────────────────────────── */

function BentoCard({
  className = "",
  title,
  body,
  children,
}: {
  className?: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className={`reveal min-w-0 ${className}`}>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_50%_0%,var(--primary-soft),transparent_65%)] opacity-0 transition duration-500 group-hover:opacity-100" />
        <div className="relative flex h-44 items-center justify-center">{children}</div>
        <h3 className="relative mt-6 text-lg font-semibold tracking-tight">{title}</h3>
        <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

function DirectVisual() {
  return (
    <div className="flex w-full max-w-lg min-w-0 items-center gap-2 sm:gap-5">
      <div className="shrink-0 rounded-2xl border bg-white p-2.5 shadow-lg transition duration-500 group-hover:-rotate-3">
        <QrPattern className="size-12 text-[#0b0d12] sm:size-20" />
      </div>
      <svg viewBox="0 0 100 8" className="h-3 min-w-6 flex-1 text-primary" preserveAspectRatio="none" aria-hidden>
        <line x1="0" y1="4" x2="100" y2="4" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 6" className="animate-dash" />
      </svg>
      <div className="w-36 shrink-0 overflow-hidden rounded-xl border bg-background shadow-lg transition duration-500 group-hover:-translate-y-1 sm:w-56">
        <div className="flex items-center gap-1.5 border-b px-3 py-2">
          <span className="size-2 rounded-full bg-red-400/80" />
          <span className="size-2 rounded-full bg-amber-400/80" />
          <span className="size-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 flex-1 truncate rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            your-site.com
          </span>
        </div>
        <div className="space-y-2 p-3">
          <div className="h-12 rounded-lg bg-gradient-to-br from-primary/30 to-sky-400/20" />
          <div className="h-2 w-3/4 rounded bg-muted" />
          <div className="h-2 w-1/2 rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

function TextCardVisual() {
  return (
    <div className="animate-float w-52 rounded-2xl bg-gradient-to-br from-primary/70 via-border to-emerald-300/60 p-px shadow-xl">
      <div className="rounded-[15px] bg-card p-4">
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
          <Quote className="size-3.5 fill-current" />
        </span>
        <p className="mt-3 text-sm leading-snug font-medium">
          Wi‑Fi: Aurora‑Guest
          <br />
          Password: sunrise2026
        </p>
        <div className="mt-3 flex h-7 items-center justify-center gap-1.5 rounded-lg bg-foreground text-[11px] font-medium text-background">
          <Copy className="size-3" /> Copy text
        </div>
      </div>
    </div>
  );
}

function FilesVisual() {
  return (
    <div className="relative h-36 w-48">
      {[
        { label: "SVG", note: "Vector", cls: "left-14 top-1 rotate-6 group-hover:translate-x-6 group-hover:rotate-12" },
        { label: "PNG", note: "1024 px", cls: "left-2 top-4 -rotate-6 group-hover:-translate-x-6 group-hover:-rotate-12" },
      ].map((f) => (
        <div
          key={f.label}
          className={`absolute w-28 rounded-2xl border bg-card p-3 shadow-xl transition duration-500 ${f.cls}`}
        >
          <div className="rounded-lg bg-white p-1.5 ring-1 ring-black/5">
            <QrPattern className="w-full text-[#0b0d12]" />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="font-semibold">{f.label}</span>
            <span className="text-muted-foreground">{f.note}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ShareVisual() {
  const icons = [MessageCircle, Send, Mail, Link2];
  const pos = ["-top-1 left-1/2 -translate-x-1/2", "top-1/2 -right-1 -translate-y-1/2", "-bottom-1 left-1/2 -translate-x-1/2", "top-1/2 -left-1 -translate-y-1/2"];
  return (
    <div className="relative size-40">
      <div className="absolute inset-4 rounded-full border border-dashed transition duration-700 group-hover:rotate-45" />
      <div className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
        <Share2 className="size-7" />
      </div>
      {icons.map((Icon, i) => (
        <span
          key={i}
          className={`absolute flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-md transition duration-500 group-hover:text-primary ${pos[i]}`}
        >
          <Icon className="size-4" />
        </span>
      ))}
    </div>
  );
}

function PrivacyVisual() {
  return (
    <div className="relative flex size-40 items-center justify-center">
      <span className="animate-ping-soft absolute size-16 rounded-full bg-primary/30" />
      <span className="animate-ping-soft absolute size-16 rounded-full bg-primary/20" style={{ animationDelay: "1.3s" }} />
      <span className="relative flex size-16 items-center justify-center rounded-2xl border bg-card text-primary shadow-lg">
        <Lock className="size-7" />
      </span>
      <span className="absolute bottom-1 rounded-full border bg-card px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-sm">
        Nothing uploaded
      </span>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need, nothing you don't"
          body="A focused tool that makes beautiful QR codes and gets out of your way."
        />
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <BentoCard
            className="md:col-span-2 lg:col-span-4"
            title="Opens the website directly"
            body="Your link goes straight into the QR code — no redirects, no middleman, and it never expires."
          >
            <DirectVisual />
          </BentoCard>
          <BentoCard
            className="lg:col-span-2"
            title="Beautiful text cards"
            body="Text QR codes open a clean, animated card with your message and one‑tap copy."
          >
            <TextCardVisual />
          </BentoCard>
          <BentoCard
            className="lg:col-span-2"
            title="Print‑ready PNG & SVG"
            body="High‑res PNG for chats and screens, crisp vector SVG for posters and packaging."
          >
            <FilesVisual />
          </BentoCard>
          <BentoCard
            className="lg:col-span-2"
            title="Share anywhere"
            body="Send it to WhatsApp, Messenger or email in one tap — or copy the link on desktop."
          >
            <ShareVisual />
          </BentoCard>
          <BentoCard
            className="md:col-span-2 lg:col-span-2"
            title="Private by design"
            body="Codes are created in your browser. Nothing you type is uploaded or stored anywhere."
          >
            <PrivacyVisual />
          </BentoCard>
        </div>
      </div>
    </section>
  );
}

/* ── Facts ────────────────────────────────────────────────────────── */

const FACTS = [
  { value: "0", label: "sign‑ups needed" },
  { value: "∞", label: "lifetime — codes never expire" },
  { value: "100%", label: "made in your browser" },
  { value: "2", label: "formats: PNG & vector SVG" },
];

export function Facts() {
  return (
    <section className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <div
            key={f.label}
            className={`reveal px-4 py-10 text-center sm:py-14 ${i % 2 ? "" : "border-r"} ${i < 2 ? "border-b lg:border-b-0" : ""} ${i === 1 ? "lg:border-r" : ""}`}
          >
            <p className="text-gradient-animated text-4xl font-semibold tracking-tight sm:text-5xl">{f.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── How it works: synced steps + phone demo ──────────────────────── */

const STEPS = [
  { title: "Create", body: "Paste a link or type a message. Your QR code is ready in an instant." },
  { title: "Scan", body: "Point any phone camera at it — iPhone or Android, no app needed." },
  { title: "Open", body: "Links open the website directly. Messages appear on a beautiful card." },
];

function Corner({ className }: { className: string }) {
  return <span className={`absolute size-6 border-primary ${className}`} />;
}

function PhoneDemo() {
  return (
    <div className="relative mx-auto w-[270px] sm:w-[290px]">
      <div className="absolute -inset-10 -z-10 rounded-full bg-primary/25 blur-3xl dark:bg-primary/15" />
      <div className="rounded-[3rem] bg-[#0b0d12] p-2.5 shadow-2xl ring-1 shadow-black/30 ring-black/10 dark:ring-white/10">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#1c212b] to-[#0b0d12]">
          <div className="absolute top-2.5 left-1/2 z-30 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />

          {/* Camera view */}
          <div className="absolute inset-x-0 top-12 text-center text-[11px] font-medium tracking-wide text-white/50 uppercase">
            Camera
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="demo-qr rounded-2xl bg-white p-3 shadow-2xl">
              <QrPattern className="size-36 text-[#0b0d12]" />
            </div>
          </div>
          <div className="demo-frame absolute inset-0 m-auto size-48">
            <Corner className="top-0 left-0 rounded-tl-xl border-t-[3px] border-l-[3px]" />
            <Corner className="top-0 right-0 rounded-tr-xl border-t-[3px] border-r-[3px]" />
            <Corner className="bottom-0 left-0 rounded-bl-xl border-b-[3px] border-l-[3px]" />
            <Corner className="right-0 bottom-0 rounded-br-xl border-r-[3px] border-b-[3px]" />
            <div className="demo-scan absolute inset-x-4 h-0.5 rounded-full bg-primary shadow-[0_0_16px_3px_var(--primary)]" />
          </div>
          <div className="absolute bottom-8 left-1/2 size-14 -translate-x-1/2 rounded-full border-4 border-white/80" />
          <div className="demo-flash absolute inset-0 z-10 bg-white" />

          {/* Opened text card */}
          <div className="demo-card absolute inset-0 z-20 flex items-center bg-gradient-to-b from-emerald-50 to-white px-4">
            <div className="w-full rounded-[22px] bg-gradient-to-br from-emerald-500/70 via-slate-200 to-emerald-300/60 p-px shadow-xl">
              <div className="rounded-[21px] bg-white p-5 text-[#0b0d12]">
                <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <Quote className="size-4 fill-current" />
                </span>
                <p className="mt-4 text-lg leading-snug font-medium tracking-tight">
                  Welcome to Café Aurora ☕
                  <br />
                  Wi‑Fi: Aurora‑Guest
                  <br />
                  Password: sunrise2026
                </p>
                <div className="mt-4 flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0b0d12] text-sm font-medium text-white">
                  <Copy className="size-4" /> Copy text
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden border-t py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-2">
        <div>
          <div className="reveal">
            <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-xs font-semibold text-primary shadow-xs">
              How it works
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
              From idea to scan in seconds
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted-foreground sm:text-lg">
              No accounts, no design tools. Anyone with a phone camera lands right on your content.
            </p>
          </div>
          <ol className="reveal mt-10 space-y-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className={`demo-step-${i + 1} relative overflow-hidden rounded-2xl border bg-card p-5 shadow-xs`}>
                <div className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft font-mono text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-border/60">
                  <span className={`demo-bar-${i + 1} block h-full origin-left bg-primary`} />
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal">
          <PhoneDemo />
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────── */

const FAQS = [
  { q: "Is it really free?", a: "Yes. You can create, download and share QR codes without an account." },
  {
    q: "How long does my QR code work?",
    a: "Forever. The link or text is stored inside the QR code itself, so there is nothing to expire.",
  },
  {
    q: "What can I put in a QR code?",
    a: "Any website link, or text up to 2,000 characters. Shorter text makes a QR code that scans more easily.",
  },
  {
    q: "What happens when someone scans a text QR code?",
    a: "Their phone opens a clean card showing your message, with a button to copy it.",
  },
  {
    q: "Should I download PNG or SVG?",
    a: "PNG is perfect for sharing in chats and on screens. SVG is a vector file that stays razor‑sharp at any print size.",
  },
  {
    q: "Do you see what I put in my QR code?",
    a: "No. QR codes are made in your browser and nothing is uploaded. Even the text card reads your message from the QR link itself.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 lg:grid-cols-[1fr_1.6fr]">
        <div className="reveal">
          <span className="inline-flex items-center rounded-full border bg-card px-3 py-1 text-xs font-semibold text-primary shadow-xs">
            FAQ
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">Questions, answered</h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">Everything you need to know before you print.</p>
        </div>
        <div className="reveal space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="faq group rounded-2xl border bg-card px-6 shadow-xs transition open:shadow-lg open:ring-1 open:ring-primary/20 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium">
                {f.q}
                <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition group-open:rotate-45 group-open:bg-primary group-open:text-primary-foreground">
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current" />
                </span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
