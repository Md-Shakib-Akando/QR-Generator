import {
  ArrowRight,
  AtSign,
  Briefcase,
  CalendarDays,
  Check,
  GraduationCap,
  IdCard,
  Package,
  Store,
  Ticket,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { Generator } from "@/components/qr/Generator";
import { QrPattern } from "@/components/qr-pattern";
import { buttonClass } from "@/components/ui/button";
import { RotatingWords } from "./RotatingWords";

const POINTS = ["Free forever", "No sign-up", "Never expires", "PNG & SVG"];

const CASES = [
  { icon: UtensilsCrossed, label: "Restaurant menus" },
  { icon: Wifi, label: "Wi‑Fi passwords" },
  { icon: IdCard, label: "Business cards" },
  { icon: CalendarDays, label: "Event details" },
  { icon: Briefcase, label: "Portfolios" },
  { icon: Package, label: "Product packaging" },
  { icon: AtSign, label: "Social profiles" },
  { icon: GraduationCap, label: "Class notes" },
  { icon: Store, label: "Shop links" },
  { icon: Ticket, label: "Ticket info" },
];

function FloatingTile({ className, delay }: { className: string; delay: string }) {
  return (
    <div
      aria-hidden
      className={`animate-float absolute hidden rounded-2xl border bg-card/80 p-3 shadow-xl backdrop-blur xl:block ${className}`}
      style={{ animationDelay: delay }}
    >
      <QrPattern className="size-16 text-foreground/80" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background */}
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
      <div className="animate-aurora absolute -top-48 left-[6%] -z-10 size-[36rem] rounded-full bg-primary/25 blur-[130px] dark:bg-primary/15" />
      <div
        className="animate-aurora absolute -top-32 right-[2%] -z-10 size-[30rem] rounded-full bg-sky-400/20 blur-[130px] dark:bg-sky-500/10"
        style={{ animationDelay: "-7s" }}
      />
      <FloatingTile className="top-40 left-[6%] -rotate-12" delay="0s" />
      <FloatingTile className="top-72 right-[7%] rotate-[10deg]" delay="-3s" />

      <div className="mx-auto max-w-6xl px-5 pt-14 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#how-it-works"
            className="animate-blur-in group inline-flex items-center gap-2 rounded-full border bg-card/70 py-1 pr-3 pl-1 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur transition hover:border-primary/40 hover:text-foreground"
          >
            <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
              New
            </span>
            Animated cards for text QR codes
            <ArrowRight className="size-3 transition group-hover:translate-x-0.5" />
          </a>

          <h1
            className="animate-blur-in mt-7 text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.045em] text-balance sm:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            QR codes for
            <br />
            <RotatingWords />
          </h1>

          <p
            className="animate-blur-in mx-auto mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Paste a link or write a message and get a sharp, scannable QR code in seconds. Links open the
            website directly — messages appear on a beautiful card.
          </p>

          <div
            className="animate-blur-in mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <a href="#create" className={buttonClass("primary", "lg", "btn-shine w-full sm:w-auto")}>
              Create your QR code <ArrowRight />
            </a>
            <a href="#how-it-works" className={buttonClass("outline", "lg", "w-full sm:w-auto")}>
              See how it works
            </a>
          </div>

          <ul
            className="animate-blur-in mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
            style={{ animationDelay: "320ms" }}
          >
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-4 text-primary" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div
          id="create"
          className="animate-blur-in relative mx-auto mt-14 max-w-4xl sm:mt-16"
          style={{ animationDelay: "420ms" }}
        >
          <div className="absolute inset-x-16 -bottom-10 top-24 -z-10 rounded-full bg-primary/[0.07] blur-3xl dark:bg-primary/10" />
          <Generator />
        </div>
      </div>

      {/* Use cases marquee */}
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:pb-24">
        <p className="text-center text-sm text-muted-foreground">Made for everything you share</p>
        <div className="group marquee-mask mt-6 overflow-hidden">
          <div className="animate-marquee flex w-max">
            {[...CASES, ...CASES].map(({ icon: Icon, label }, i) => (
              <span key={i} aria-hidden={i >= CASES.length} className="pr-3">
                <span className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-2 text-sm whitespace-nowrap text-muted-foreground shadow-xs">
                  <Icon className="size-4 text-primary" />
                  {label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
