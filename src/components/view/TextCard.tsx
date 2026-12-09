import { Quote } from "lucide-react";
import { CopyTextButton } from "@/components/view/CopyTextButton";
import { cn } from "@/lib/utils";

/** Animated card that presents text shared through a QR code. */
export function TextCard({ text }: { text: string }) {
  const lines = text.split("\n");
  const short = text.length <= 220 && lines.length <= 6;

  return (
    <div className="animate-card-in rounded-[30px] bg-gradient-to-br from-primary/80 via-border to-emerald-300/60 p-px shadow-2xl shadow-primary/20 dark:shadow-black/50">
      <div className="relative overflow-hidden rounded-[29px] bg-card">
        <div
          aria-hidden
          className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent dark:via-white/[0.07]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-primary/10 blur-2xl"
        />

        <div className="relative px-7 pt-7 pb-6 sm:px-9 sm:pt-9">
          <span className="animate-line-in flex size-10 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Quote className="size-[18px] fill-current" />
          </span>
          <p
            className={cn(
              "mt-6 break-words whitespace-pre-wrap",
              short
                ? "text-2xl leading-snug font-medium tracking-tight sm:text-[28px]"
                : "text-[17px] leading-relaxed",
            )}
          >
            {lines.map((line, i) => (
              <span
                key={i}
                className="animate-line-in block"
                style={{ animationDelay: `${380 + Math.min(i, 14) * 70}ms` }}
              >
                {line || "\u00a0"}
              </span>
            ))}
          </p>
        </div>

        <div
          className="animate-line-in relative px-4 pb-4 sm:px-5 sm:pb-5"
          style={{ animationDelay: `${520 + Math.min(lines.length, 14) * 70}ms` }}
        >
          <CopyTextButton text={text} />
        </div>
      </div>
    </div>
  );
}

export function TextCardSkeleton() {
  return (
    <div className="space-y-5 rounded-[30px] border bg-card p-7" aria-busy>
      <div className="size-10 animate-pulse rounded-2xl bg-muted" />
      <div className="h-24 animate-pulse rounded-xl bg-muted" />
      <div className="h-12 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
