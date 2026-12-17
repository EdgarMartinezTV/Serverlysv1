"use client";

import { openAssistant } from "./assistant";

/**
 * Unstyled "open ConvoAI" button: the caller supplies the classes, so it can
 * stand in for any link-shaped CTA. Added 2026-12-17 when the public phone
 * line was retired — the old "Call …" buttons became "Chat with us".
 */
export function OpenChat({
  className,
  prompt,
  children = "Chat with us",
}: {
  className?: string;
  prompt?: string;
  children?: React.ReactNode;
}) {
  return (
    <button type="button" aria-haspopup="dialog" className={className} onClick={() => openAssistant(prompt)}>
      {children}
    </button>
  );
}
