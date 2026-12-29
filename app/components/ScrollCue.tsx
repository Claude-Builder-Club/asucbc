"use client";

import type { MouseEvent } from "react";
import { ChevronDown } from "lucide-react";

/** Desktop hint that there is more below; clicking it scrolls to `targetId` */
export default function ScrollCue({ targetId }: { targetId: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      data-umami-event="Scroll for more"
      className="hidden lg:flex self-center items-center gap-1.5 my-3 xshort:my-1.5 px-4 py-2 xshort:py-1 rounded-lg text-sm font-medium text-[var(--theme-text-primary)] hover:text-[var(--theme-text-accent)]"
    >
      Scroll for more
      <ChevronDown aria-hidden="true" className="w-4 h-4 motion-safe:animate-bounce" />
    </a>
  );
}
