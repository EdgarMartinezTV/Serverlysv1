import Image from "next/image";
import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";

/**
 * "Powered by ConvoAI" (Edgar 2026-12-23). A small pill with the real
 * ConvoAI app icon (public/brand). A label, not a link: Edgar 2026-12-23
 * asked for no links to /ai-chatbot from this page.
 * Used under the hero CTA and under the plans heading.
 */
export function PoweredByConvoAI({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pr-3.5 pl-1 text-small text-fg-on-dark-secondary ring-1 ring-white/15",
        className,
      )}
    >
      <Image src="/brand/convoai-favicon.png" alt="" width={24} height={24} className="size-6 rounded-md" />
      <span>
        {tx("Powered by")} <b className="font-semibold text-white">ConvoAI</b>
      </span>
    </span>
  );
}
