import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" className="fill-foreground" />
      <g className="fill-background">
        <path d="M7 7h8v8H7zm2 2v4h4V9zM17 7h8v8h-8zm2 2v4h4V9zM7 17h8v8H7zm2 2v4h4v-4z" />
      </g>
      <rect x="17" y="17" width="3.5" height="3.5" rx="0.6" className="fill-primary" />
      <rect x="21.5" y="21.5" width="3.5" height="3.5" rx="0.6" className="fill-primary" />
      <rect x="21.5" y="17" width="3.5" height="3.5" rx="0.6" className="fill-background" />
      <rect x="17" y="21.5" width="3.5" height="3.5" rx="0.6" className="fill-background" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
      <LogoMark />
      <span className="text-[17px]">{SITE_NAME}</span>
    </Link>
  );
}
