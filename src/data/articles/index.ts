import type { Article, ArticleCategory, Block } from "./types";
import { originalArticles } from "./original";
import { legacyArticles } from "./legacy";
import { batch20261025 } from "./batch-2026-10-25";
import { batch20261029 } from "./batch-2026-10-29";
import { batch20261109 } from "./batch-2026-11-09";
import { batch20261112 } from "./batch-2026-11-12";
import { batch20261114 } from "./batch-2026-11-14";
import { batch20261115 } from "./batch-2026-11-15";
import { batch20261116 } from "./batch-2026-11-16";
import { batch20261120 } from "./batch-2026-11-20";
import { batch20261121 } from "./batch-2026-11-21";
import { batch20261122 } from "./batch-2026-11-22";
import { batch20261123 } from "./batch-2026-11-23";
import { batch20261123b } from "./batch-2026-11-23b";
import { batch20261124 } from "./batch-2026-11-24";
import { batch20261124b } from "./batch-2026-11-24b";
import { batch20261125 } from "./batch-2026-11-25";
import { batch20261125b } from "./batch-2026-11-25b";
import { batch20261129 } from "./batch-2026-11-29";
import { batch20261130 } from "./batch-2026-11-30";
import { batch20261201 } from "./batch-2026-12-01";
import { batch20261201b } from "./batch-2026-12-01b";
import { batch20261202 } from "./batch-2026-12-02";
import { batch20261204 } from "./batch-2026-12-04";
import { batch20261204b } from "./batch-2026-12-04b";
import { batch20261207 } from "./batch-2026-12-07";
import { batch20261207Hosting } from "./batch-2026-12-07-hosting";
import { batch20261207Domains } from "./batch-2026-12-07-domains";
import { batch20261207Performance } from "./batch-2026-12-07-performance";
import { batch20261207Ai } from "./batch-2026-12-07-ai";
import { batch20261207GettingStarted } from "./batch-2026-12-07-getting-started";
import { batch20261207Security } from "./batch-2026-12-07-security";
import { batch20261207Wordpress } from "./batch-2026-12-07-wordpress";
import { batch20261207Ecommerce } from "./batch-2026-12-07-ecommerce";
import { batch20261208Hosting } from "./batch-2026-12-08-hosting";
import { batch20261208Domains } from "./batch-2026-12-08-domains";
import { batch20261208Performance } from "./batch-2026-12-08-performance";
import { batch20261208Ai } from "./batch-2026-12-08-ai";
import { batch20261208GettingStarted } from "./batch-2026-12-08-getting-started";
import { batch20261208Security } from "./batch-2026-12-08-security";
import { batch20261208Wordpress } from "./batch-2026-12-08-wordpress";
import { batch20261208Ecommerce } from "./batch-2026-12-08-ecommerce";
import { batch20261210Hosting } from "./batch-2026-12-10-hosting";
import { batch20261210Domains } from "./batch-2026-12-10-domains";
import { batch20261210Performance } from "./batch-2026-12-10-performance";
import { batch20261210Ai } from "./batch-2026-12-10-ai";
import { batch20261210GettingStarted } from "./batch-2026-12-10-getting-started";
import { batch20261210Security } from "./batch-2026-12-10-security";
import { batch20261210Wordpress } from "./batch-2026-12-10-wordpress";
import { batch20261210Ecommerce } from "./batch-2026-12-10-ecommerce";
import { batch20261211Nxdomain } from "./batch-2026-12-11-nxdomain";
import { batch20261211Reached } from "./batch-2026-12-11-reached";
import { batch20261211Upload } from "./batch-2026-12-11-upload";
import { batch20261211Selfhost } from "./batch-2026-12-11-selfhost";
import { batch20261211Inbound } from "./batch-2026-12-11-inbound";
import { batch20261213B1 } from "./batch-2026-12-13-b1";
import { batch20261213B2 } from "./batch-2026-12-13-b2";
import { batch20261213B3 } from "./batch-2026-12-13-b3";
import { batch20261213B4 } from "./batch-2026-12-13-b4";
import { batch20261213B5 } from "./batch-2026-12-13-b5";
import { batch20261213B6 } from "./batch-2026-12-13-b6";
import { batch20261214Hosting } from "./batch-2026-12-14-hosting";
import { batch20261214Domains } from "./batch-2026-12-14-domains";
import { batch20261214Performance } from "./batch-2026-12-14-performance";
import { batch20261214Ai } from "./batch-2026-12-14-ai";
import { batch20261214GettingStarted } from "./batch-2026-12-14-getting-started";
import { batch20261214Security } from "./batch-2026-12-14-security";
import { batch20261214Wordpress } from "./batch-2026-12-14-wordpress";
import { batch20261214Ecommerce } from "./batch-2026-12-14-ecommerce";
import { batch20261214Marketing } from "./batch-2026-12-14-marketing";
import { batch20261214Business } from "./batch-2026-12-14-business";
import { batch20261216Wordpress } from "./batch-2026-12-16-wordpress";
import { batch20261216Security } from "./batch-2026-12-16-security";
import { batch20261216Google } from "./batch-2026-12-16-google";
import { batch20261216MarketShare } from "./batch-2026-12-16-market-share";
import { batch20261216Trends } from "./batch-2026-12-16-trends";
import { batch20261218 } from "./batch-2026-12-18";
import { batch20261219Hosting } from "./batch-2026-12-19-hosting";
import { batch20261219Domains } from "./batch-2026-12-19-domains";
import { batch20261219Performance } from "./batch-2026-12-19-performance";
import { batch20261219Ai } from "./batch-2026-12-19-ai";
import { batch20261219GettingStarted } from "./batch-2026-12-19-getting-started";
import { batch20261219Security } from "./batch-2026-12-19-security";
import { batch20261219Wordpress } from "./batch-2026-12-19-wordpress";
import { batch20261219Ecommerce } from "./batch-2026-12-19-ecommerce";
import { batch20261219Marketing } from "./batch-2026-12-19-marketing";
import { batch20261219Business } from "./batch-2026-12-19-business";
import { batch20261220Hosting } from "./batch-2026-12-20-hosting";
import { batch20261220Domains } from "./batch-2026-12-20-domains";
import { batch20261220Performance } from "./batch-2026-12-20-performance";
import { batch20261220Ai } from "./batch-2026-12-20-ai";
import { batch20261220GettingStarted } from "./batch-2026-12-20-getting-started";
import { batch20261220Security } from "./batch-2026-12-20-security";
import { batch20261220Wordpress } from "./batch-2026-12-20-wordpress";
import { batch20261220Ecommerce } from "./batch-2026-12-20-ecommerce";
import { batch20261220Marketing } from "./batch-2026-12-20-marketing";
import { batch20261220Business } from "./batch-2026-12-20-business";
import { batch20261224Hosting } from "./batch-2026-12-24-hosting";
import { batch20261224Domains } from "./batch-2026-12-24-domains";
import { batch20261224Performance } from "./batch-2026-12-24-performance";
import { batch20261224Ai } from "./batch-2026-12-24-ai";
import { batch20261224GettingStarted } from "./batch-2026-12-24-getting-started";
import { batch20261224Security } from "./batch-2026-12-24-security";
import { batch20261224Wordpress } from "./batch-2026-12-24-wordpress";
import { batch20261224Ecommerce } from "./batch-2026-12-24-ecommerce";
import { batch20261224Marketing } from "./batch-2026-12-24-marketing";
import { batch20261224Business } from "./batch-2026-12-24-business";
import { batch20261226Hosting } from "./batch-2026-12-26-hosting";
import { batch20261226Domains } from "./batch-2026-12-26-domains";
import { batch20261226Performance } from "./batch-2026-12-26-performance";
import { batch20261226Ai } from "./batch-2026-12-26-ai";
import { batch20261226GettingStarted } from "./batch-2026-12-26-getting-started";
import { batch20261226Security } from "./batch-2026-12-26-security";
import { batch20261226Wordpress } from "./batch-2026-12-26-wordpress";
import { batch20261226Ecommerce } from "./batch-2026-12-26-ecommerce";
import { batch20261226Marketing } from "./batch-2026-12-26-marketing";
import { batch20261226Business } from "./batch-2026-12-26-business";

export type { Article, ArticleCategory, Block };

/**
 * Every article on the site.
 *
 * Two sources, deliberately kept apart on disk:
 *
 *   · `original` — written for this rebuild, by hand (plus the dated
 *                  `batch-*` files, same rules, split out to keep files reviewable).
 *   · `legacy`   — the 71 posts that were live and indexed on the previous
 *                  serverlys.com. They were ported rather than dropped because
 *                  they are the archive Google already ranks; deleting them at
 *                  cutover would have turned 71 ranking URLs into 404s and
 *                  thrown away the topical authority that makes the commercial
 *                  pages rank at all.
 *
 * They merge into one list here because nothing downstream should care which
 * is which — same type, same rules, same rendering.
 *
 * SORTED NEWEST FIRST, and that sort is load-bearing: the blog index takes the
 * head of this list as its lead article, and "whatever happened to be first in
 * the file" is not an editorial decision.
 */
export const articles: readonly Article[] = [...originalArticles, ...batch20261025, ...batch20261029, ...batch20261109, ...batch20261112, ...batch20261114, ...batch20261115, ...batch20261116, ...batch20261120, ...batch20261121, ...batch20261122, ...batch20261123, ...batch20261123b, ...batch20261124, ...batch20261124b, ...batch20261125, ...batch20261125b, ...batch20261129, ...batch20261130, ...batch20261201, ...batch20261201b, ...batch20261202, ...batch20261204, ...batch20261204b, ...batch20261207, ...batch20261207Hosting, ...batch20261207Domains, ...batch20261207Performance, ...batch20261207Ai, ...batch20261207GettingStarted, ...batch20261207Security, ...batch20261207Wordpress, ...batch20261207Ecommerce, ...batch20261208Hosting, ...batch20261208Domains, ...batch20261208Performance, ...batch20261208Ai, ...batch20261208GettingStarted, ...batch20261208Security, ...batch20261208Wordpress, ...batch20261208Ecommerce, ...batch20261210Hosting, ...batch20261210Domains, ...batch20261210Performance, ...batch20261210Ai, ...batch20261210GettingStarted, ...batch20261210Security, ...batch20261210Wordpress, ...batch20261210Ecommerce, ...batch20261211Nxdomain, ...batch20261211Reached, ...batch20261211Upload, ...batch20261211Selfhost, ...batch20261211Inbound, ...batch20261213B1, ...batch20261213B2, ...batch20261213B3, ...batch20261213B4, ...batch20261213B5, ...batch20261213B6, ...batch20261214Hosting, ...batch20261214Domains, ...batch20261214Performance, ...batch20261214Ai, ...batch20261214GettingStarted, ...batch20261214Security, ...batch20261214Wordpress, ...batch20261214Ecommerce, ...batch20261214Marketing, ...batch20261214Business, ...batch20261216Wordpress, ...batch20261216Security, ...batch20261216Google, ...batch20261216MarketShare, ...batch20261216Trends, ...batch20261218, ...batch20261219Hosting, ...batch20261219Domains, ...batch20261219Performance, ...batch20261219Ai, ...batch20261219GettingStarted, ...batch20261219Security, ...batch20261219Wordpress, ...batch20261219Ecommerce, ...batch20261219Marketing, ...batch20261219Business, ...batch20261220Hosting, ...batch20261220Domains, ...batch20261220Performance, ...batch20261220Ai, ...batch20261220GettingStarted, ...batch20261220Security, ...batch20261220Wordpress, ...batch20261220Ecommerce, ...batch20261220Marketing, ...batch20261220Business, ...batch20261224Hosting, ...batch20261224Domains, ...batch20261224Performance, ...batch20261224Ai, ...batch20261224GettingStarted, ...batch20261224Security, ...batch20261224Wordpress, ...batch20261224Ecommerce, ...batch20261224Marketing, ...batch20261224Business, ...batch20261226Hosting, ...batch20261226Domains, ...batch20261226Performance, ...batch20261226Ai, ...batch20261226GettingStarted, ...batch20261226Security, ...batch20261226Wordpress, ...batch20261226Ecommerce, ...batch20261226Marketing, ...batch20261226Business, ...legacyArticles].sort(
  (a, b) => b.published.localeCompare(a.published),
);

const bySlug = new Map(articles.map((a) => [a.slug, a]));

export function articleBySlug(slug: string): Article | undefined {
  return bySlug.get(slug);
}

/** Words per minute for reading time. Deliberately conservative. */
const WPM = 220;

function blockText(block: Block): string {
  switch (block.type) {
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "callout":
      return `${block.title} ${block.text}`;
    case "table":
      return [...block.head, ...block.rows.flat()].join(" ");
    /*
     * Code is excluded from the word count, not counted at 220wpm. Nobody
     * reads an nginx block at prose speed, and counting it inflated the
     * estimate on the technical posts to the point of being useless.
     */
    case "code":
      return "";
    case "image":
      return block.caption ?? "";
    default:
      return block.text;
  }
}

export function readingMinutes(article: Article): number {
  return Math.max(1, Math.round(wordCount(article) / WPM));
}

/** Total prose words. Used by reading time and the editorial audit script. */
export function wordCount(article: Article): number {
  return article.body.reduce((n, block) => {
    const text = blockText(block).trim();
    return n + (text ? text.split(/\s+/).length : 0);
  }, 0);
}

export function articlesByCategory(category: ArticleCategory): readonly Article[] {
  return articles.filter((a) => a.category === category);
}

/**
 * A stable offset in [0, span) derived from a slug.
 *
 * ⚠ DETERMINISTIC BY REQUIREMENT, NOT BY PREFERENCE. These pages are statically
 * generated, so the same slug must produce the same neighbours on every build —
 * otherwise the internal link graph reshuffles on each deploy, which churns
 * crawl signals for no editorial reason. `Math.random()` would be a bug here,
 * not a shortcut.
 */
function stableOffset(slug: string, span: number): number {
  if (span <= 0) return 0;
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) % 1_000_003;
  return h % span;
}

/**
 * Related reading.
 *
 * ⚠ THIS WALKS A CYCLE RATHER THAN TAKING THE FIRST THREE, AND THE DIFFERENCE
 * IS AN INTERNAL-LINKING BUG WORTH SPELLING OUT.
 *
 * It used to be `[...sameCategory, ...rest].slice(0, limit)`. That returns the
 * first three articles in ARRAY ORDER, which means every article in a category
 * points at the same three — so in Hosting, all 18 articles linked to the same
 * 3 and the remaining 15 received no inbound link from any related module at
 * all. Measured on the built site: 18 articles had exactly ONE inbound internal
 * link, which was the blog index. Whatever internal authority these clusters
 * pass was landing on 3 posts per category and starving the rest.
 *
 * Walking forward cyclically from the article's own position fixes the
 * distribution exactly: in a category of k > limit articles, every article
 * links to the `limit` that follow it and therefore RECEIVES exactly `limit`
 * inbound links. No article is starved and none is over-weighted.
 *
 * ⚠ THE PADDING IS ALSO ROTATED. AI and Ecommerce hold two articles each, so
 * the same-category walk cannot fill three slots and the remainder comes from
 * other categories. Taking those from the top of the array would recreate the
 * original fault in miniature — every small-category article padding onto the
 * same first few posts — so the padding starts at a slug-derived offset.
 *
 * Still same-category first: these links are topical signals, not filler.
 */
export function relatedArticles(article: Article, limit = 3): readonly Article[] {
  const pool = articlesByCategory(article.category);
  const index = pool.findIndex((a) => a.slug === article.slug);
  const picked: Article[] = [];

  /*
   * `step` starts at 1 so the article never selects itself, and stops before a
   * full lap so it cannot select itself on the wrap either.
   */
  if (index >= 0) {
    for (let step = 1; step < pool.length && picked.length < limit; step += 1) {
      picked.push(pool[(index + step) % pool.length]);
    }
  }

  if (picked.length < limit) {
    const rest = articles.filter((a) => a.category !== article.category);
    const offset = stableOffset(article.slug, rest.length);
    for (let step = 0; step < rest.length && picked.length < limit; step += 1) {
      picked.push(rest[(offset + step) % rest.length]);
    }
  }

  return picked;
}

/**
 * Categories that actually have articles, in a fixed editorial order rather
 * than whatever order the archive happens to be sorted in — the order is the
 * navigation, and it should not change when someone publishes a post.
 */
const CATEGORY_ORDER: readonly ArticleCategory[] = [
  "Hosting",
  "WordPress",
  "Performance",
  "Security",
  "Domains",
  "Ecommerce",
  "Marketing",
  "Business",
  "AI",
  "Getting started",
];

export const articleCategories: readonly ArticleCategory[] = CATEGORY_ORDER.filter((c) =>
  articles.some((a) => a.category === c),
);

/**
 * Stable slug for a category: the in-page anchor on the blog index AND the
 * path segment of its archive page, /blog/category/<slug>.
 */
export function categorySlug(category: ArticleCategory): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export function categoryBySlug(slug: string): ArticleCategory | undefined {
  return articleCategories.find((c) => categorySlug(c) === slug);
}

/** One line under each category heading on the blog. */
export const categoryDescriptions: Record<ArticleCategory, string> = {
  Hosting: "What hosting actually costs, which kind you need, and how to tell a good plan from a cheap one.",
  WordPress: "Running WordPress well: themes, plugins, updates and the settings that matter.",
  Performance: "Making pages fast, measuring it properly, and fixing what slows them down.",
  Security: "Keeping a small business site safe without becoming a security engineer.",
  Domains: "Choosing, registering, transferring and protecting the name your business lives at.",
  Ecommerce: "Selling online: stores, checkout and the hosting that keeps them up on a busy day.",
  Marketing: "Getting found and getting customers: SEO, local search, backlinks, ads and lead generation for small businesses.",
  Business: "Starting and growing a small business: ideas, budgets, first customers and the online basics that support them.",
  AI: "Where AI genuinely helps a small business, and where it does not: chat agents, AI search visibility and the tools worth paying for.",
  "Getting started": "First steps for a new website, explained without the jargon: domains, hosting, email and getting your first pages live.",
};
