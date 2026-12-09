"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const WORDS = ["your website", "your Wi‑Fi", "your menu", "your message", "your portfolio", "your event"];

export function RotatingWords() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  const prev = (index - 1 + WORDS.length) % WORDS.length;
  return (
    <span className="relative inline-grid justify-items-center pb-[0.08em]">
      <span className="sr-only">anything you share</span>
      {WORDS.map((word, i) => (
        <span
          key={word}
          aria-hidden
          className={cn(
            "text-gradient-animated col-start-1 row-start-1 whitespace-nowrap transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            i === index
              ? "translate-y-0 opacity-100 blur-0"
              : i === prev
                ? "-translate-y-[60%] opacity-0 blur-md"
                : "translate-y-[60%] opacity-0 blur-md",
          )}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
