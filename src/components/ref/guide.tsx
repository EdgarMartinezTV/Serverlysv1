import Link from "next/link";
import { cn } from "@/lib/utils";
import { Grid } from "./kit";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * A long-form explainer band: a run of H2 sections set as plain reading
 * copy in one centred column, for tool and service pages that need to say
 * more than a card grid can (2026-12-24 SEO pass: /transfer-domain and
 * /whois-lookup). Deliberately unstyled beyond the site's type tokens so it
 * sits quietly between the reference bands.
 *
 * Copy is written as strings with two inline marks only:
 *   [anchor](/route) or [anchor](https://…)  — a link (external opens in a new tab)
 *   **text**                                  — bold (never put a link inside it)
 */

export type GuideBlock = string | { ol: readonly string[] } | { ul: readonly string[] };
export type GuideSection = { id: string; title: string; blocks: readonly GuideBlock[] };

const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;

function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          const cls = "font-medium text-primary underline decoration-from-font hover:text-primary-hover";
          return /^https?:\/\//.test(href) ? (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
              {tx(label)}
            </a>
          ) : (
            <Link key={i} href={lh(href)} className={cls}>
              {tx(label)}
            </Link>
          );
        }
        const bold = /^\*\*([^*]+)\*\*$/.exec(part);
        if (bold) return <strong key={i} className="font-semibold text-fg">{tx(bold[1])}</strong>;
        return <span key={i}>{tx(part)}</span>;
      })}
    </>
  );
}

export function Guide({
  id,
  title,
  intro,
  sections,
  surface = "canvas",
}: {
  id: string;
  title: string;
  intro?: string;
  sections: readonly GuideSection[];
  /** `muted` sets the band apart when it sits between two plain canvas bands. */
  surface?: "canvas" | "muted" | "white";
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className={cn(
        "py-16 lg:py-24",
        surface === "muted" ? "bg-canvas-secondary" : surface === "white" ? "bg-white" : "bg-canvas",
      )}>
      <Grid>
        <div className="mx-auto max-w-[760px]">
          <h2 id={`${id}-heading`} className="display-lg text-fg">
            {tx(title)}
          </h2>
          {intro && (
            <p className="mt-4 text-body-lg text-fg-secondary">
              <Inline text={intro} />
            </p>
          )}
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="mt-12 scroll-mt-24">
              <h2 className="text-[28px] leading-9 font-normal tracking-[-0.14px] text-fg lg:text-[32px] lg:leading-10">
                {tx(s.title)}
              </h2>
              <div className="mt-4 flex flex-col gap-4 text-body text-fg-secondary">
                {s.blocks.map((b, i) => {
                  if (typeof b === "string")
                    return (
                      <p key={i}>
                        <Inline text={b} />
                      </p>
                    );
                  const items = "ol" in b ? b.ol : b.ul;
                  const List = "ol" in b ? "ol" : "ul";
                  return (
                    <List
                      key={i}
                      className={cn("ml-5 flex flex-col gap-2", "ol" in b ? "list-decimal" : "list-disc")}
                    >
                      {items.map((item) => (
                        <li key={item} className="pl-1">
                          <Inline text={item} />
                        </li>
                      ))}
                    </List>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Grid>
    </section>
  );
}
