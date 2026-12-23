"use client";

import { useState } from "react";
import Link from "next/link";
import { Grid, Minus, Plus } from "@/components/ref/kit";
import type { FaqItem } from "@/components/ref/faqs";
import { askAssistant } from "@/components/assistant/assistant";
import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * The reference's current FAQ band: title and description on the left, the
 * questions on the right with the first one open, and "Didn't find your
 * answer? Ask …" under the last. Same disclosure behaviour as
 * components/ref/faqs.tsx (independent panels, button + region).
 */
export function SplitFaq({
  id,
  title,
  description,
  items,
  more,
  ask,
  askPrompt,
}: {
  id: string;
  title: string;
  description: string;
  items: readonly FaqItem[];
  more: string;
  ask: string;
  askPrompt: string;
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id={id} aria-labelledby="wa-faq-heading" className="scroll-mt-24 bg-canvas-dark py-14 xl:py-20">
      <Grid>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 id="wa-faq-heading" className="text-[36px] leading-[44px] font-normal tracking-[-0.02em] text-fg-on-dark lg:text-[48px] lg:leading-[56px]">
              {tx(title)}
            </h2>
            <p className="mt-4 text-body text-fg-on-dark-secondary">{tx(description)}</p>
          </div>

          <div>
            {items.map((f, i) => {
              const isOpen = open.has(i);
              return (
                <div key={f.q} className="border-b border-line-on-dark py-5 first:pt-0">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`wa-faq-panel-${i}`}
                      id={`wa-faq-button-${i}`}
                      onClick={() => toggle(i)}
                      className="flex w-full items-start justify-between gap-4 text-left text-[18px] leading-[26px] tracking-[-0.09px] text-fg-on-dark"
                    >
                      <span>{tx(f.q)}</span>
                      <span aria-hidden className="mt-1 shrink-0">
                        {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={`wa-faq-panel-${i}`} role="region" aria-labelledby={`wa-faq-button-${i}`} className="flex flex-col gap-4 pt-4 text-body text-fg-on-dark-secondary">
                      {f.a.map((b, j) =>
                        b.type === "ul" ? (
                          <ul key={j} className="list-disc pl-5">
                            {b.items.map((it) => (
                              <li key={it}>{tx(it)}</li>
                            ))}
                          </ul>
                        ) : (
                          <p key={j}>
                            {b.runs.map((r, k) =>
                              "href" in r ? (
                                <Link key={k} href={lh(r.href)} className="text-brand-400 underline underline-offset-2 hover:text-white">
                                  {tx(r.text)}
                                </Link>
                              ) : (
                                <span key={k}>{tx(r.text)}</span>
                              ),
                            )}
                          </p>
                        ),
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            <p className="pt-6 text-[18px] leading-[26px] text-fg-on-dark">
              {tx(more)}{" "}
              <button type="button" onClick={() => askAssistant(askPrompt)} className={cn("font-semibold text-brand-400 hover:text-white")}>
                {tx(ask)}
              </button>
            </p>
          </div>
        </div>
      </Grid>
    </section>
  );
}
