/**
 * Article content model.
 *
 * Split out from the data so that a generated post file can import the type
 * without importing the whole 76-article archive — which would be a require
 * cycle, since the archive's barrel is itself assembled in index.ts.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  /**
   * A sub-heading. Deliberately carries NO id: only h2s appear in the contents
   * nav, and giving h3s anchors invites a two-level nav that this layout has
   * no room for. They are still real headings for outline and accessibility.
   */
  | { type: "h3"; text: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "ol"; items: readonly string[] }
  | { type: "callout"; title: string; text: string }
  /**
   * A comparison table. `head` may be empty for a plain two-column layout.
   * Rows are ragged-safe: the renderer pads short rows rather than throwing.
   */
  | { type: "table"; head: readonly string[]; rows: readonly (readonly string[])[] }
  /** A code block. `lang` is a label only — no syntax highlighter is shipped. */
  | { type: "code"; code: string; lang?: string }
  /** A pulled-out statement. Not a testimonial — see the editorial rules above. */
  | { type: "quote"; text: string }
  /**
   * A real screenshot or diagram from /public. `w`/`h` are the file's pixel
   * size (reserves space, no layout shift). Plan screenshots live in
   * /blog/plans/ and are captured from serverlys.com with the seasonal sale
   * off; the caption says when. `href` makes the image a link (e.g. to the
   * plan page it shows).
   */
  | { type: "image"; src: string; alt: string; w: number; h: number; caption?: string; href?: string };

export type ArticleCategory =
  | "Hosting"
  | "Domains"
  | "Performance"
  | "AI"
  | "Getting started"
  | "Security"
  | "WordPress"
  | "Ecommerce"
  | "Marketing"
  | "Business";

export type Article = {
  slug: string;
  title: string;
  /** Shorter <title> for search results when the headline runs past ~60 characters. */
  seoTitle?: string;
  /** Meta description and the card summary. One sentence. */
  description: string;
  category: ArticleCategory;
  /** ISO date. The day it was published on serverlys.com. */
  published: string;
  /**
   * ISO date of the last real content revision, when there was one. Feeds
   * dateModified, the sitemap lastmod and the visible "Updated" line. Never
   * bump it for a typo or a redeploy — only when the substance changed.
   */
  updated?: string;
  body: readonly Block[];
};
