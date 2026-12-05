"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Premium primitives for /website-design (2026-12-05 premium pass).
 *
 *  - Bezel: the "double-bezel" enclosure — a hairline tray (outer shell) with
 *    the content plate (inner core) seated inside it, concentric radii.
 *  - Pill: rounded CTA with the trailing arrow in its own nested circle,
 *    which drifts up-right on hover; the whole pill presses in on click.
 *  - Tag: microscopic pill eyebrow above headings.
 *  - FadeUp: heavy fade-up with blur release on entering the viewport
 *    (transform/opacity/filter only; reduced-motion → static).
 */

export const EASE = [0.32, 0.72, 0, 1] as const;

export function Bezel({
  children,
  className,
  coreClassName,
  tone = "light",
  radius = 32,
  shell,
}: {
  children: React.ReactNode;
  /** Replaces the default tray colours (bg + ring). */
  shell?: string;
  className?: string;
  coreClassName?: string;
  tone?: "light" | "dark";
  radius?: number;
}) {
  return (
    <div
      className={cn(
        "p-1.5",
        shell ?? (tone === "light" ? "bg-black/[0.035] ring-1 ring-black/[0.05]" : "bg-white/[0.04] ring-1 ring-white/[0.08]"),
        className,
      )}
      style={{ borderRadius: radius }}
    >
      <div
        className={cn(
          "h-full",
          tone === "light"
            ? "bg-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_30px_60px_-30px_rgb(11_21_48/0.18)]"
            : "bg-[#0a1124] shadow-[inset_0_1px_1px_rgb(255_255_255/0.08)]",
          coreClassName,
        )}
        style={{ borderRadius: radius - 6 }}
      >
        {children}
      </div>
    </div>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("size-3.5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

type PillTone = "white" | "blue" | "ink" | "ghost-dark" | "ghost-light";

const PILL: Record<PillTone, { base: string; dot: string }> = {
  white: { base: "bg-white text-[#0b1530] hover:bg-[#f4f6ff]", dot: "bg-[#0b1530] text-white" },
  blue: { base: "bg-primary text-white hover:bg-primary-hover", dot: "bg-white/15 text-white" },
  ink: { base: "bg-[#0b1530] text-white hover:bg-[#16224a]", dot: "bg-white/12 text-white" },
  "ghost-dark": { base: "text-white ring-1 ring-white/20 hover:bg-white/[0.06]", dot: "bg-white/10 text-white" },
  "ghost-light": { base: "text-[#0b1530] ring-1 ring-black/10 hover:bg-black/[0.03]", dot: "bg-black/[0.05] text-[#0b1530]" },
};

export function Pill({
  href,
  children,
  tone = "white",
  className,
  size = "md",
  icon,
}: {
  href: string;
  children: React.ReactNode;
  tone?: PillTone;
  className?: string;
  size?: "md" | "lg";
  icon?: React.ReactNode;
}) {
  const t = PILL[tone];
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center justify-between gap-4 rounded-full font-semibold transition-[background-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]",
        size === "lg" ? "h-14 pr-2 pl-7 text-[16px]" : "h-12 pr-1.5 pl-5 text-[14.5px]",
        t.base,
        className,
      )}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105",
          size === "lg" ? "size-10" : "size-9",
          t.dot,
        )}
      >
        {icon ?? <Arrow />}
      </span>
    </a>
  );
}

export function Tag({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] font-semibold tracking-[0.2em] uppercase",
        dark ? "bg-white/[0.06] text-[#b7c9ff] ring-1 ring-white/10" : "bg-[#0000ff]/[0.06] text-primary ring-1 ring-[#0000ff]/10",
        className,
      )}
    >
      <span className={cn("size-1 rounded-full", dark ? "bg-[#5f8bff]" : "bg-primary")} />
      {children}
    </p>
  );
}

export function FadeUp({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  if (reduce) {
    const T = as;
    return <T className={className}>{children}</T>;
  }
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay: delay / 1000, ease: EASE }}
    >
      {children}
    </M>
  );
}
