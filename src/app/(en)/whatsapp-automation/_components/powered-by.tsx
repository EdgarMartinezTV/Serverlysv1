import Image from "next/image";
import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";

/**
 * "Powered by ConvoAI" (Edgar 2026-12-23). A small pill with the real
 * ConvoAI app icon (public/brand), linking to the ConvoAI site
 * (https://convoai.cloud/, Edgar 2026-12-23; never /ai-chatbot).
 * Used under the hero CTA and under the plans heading.
 */
export function PoweredByConvoAI({ className }: { className?: string }) {
  return (
    <a
      href="https://convoai.cloud/"
      target="_blank"
      rel="noopener"
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pr-3.5 pl-1 text-small text-fg-on-dark-secondary ring-1 ring-white/15 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        className,
      )}
    >
      <Image src="/brand/convoai-favicon.png" alt="" width={24} height={24} className="size-6 rounded-md" />
      <span>
        {tx("Powered by")} <b className="font-semibold text-white">ConvoAI</b>
      </span>
      <span className="sr-only"> ({tx("opens in a new tab")})</span>
    </a>
  );
}
