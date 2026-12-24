import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/data/routes";
import { articles, articleCategories, categorySlug } from "@/data/articles";
import { AUTHOR_PERSON, canonical } from "@/lib/seo";
import { ES_PATHS, esPath } from "@/i18n/paths";

const LANG = (path: string) => ({ "en-US": path, "es-US": esPath(path), "x-default": path });
import { tutorials, tutorialPath } from "@/data/tutorials";

/**
 * Registry pairs (routes.ts `languages`) list en-US and es-US only, but every
 * one of those pages declares x-default → the English URL in its <head>. The
 * sitemap must say the same, so x-default is filled in from en-US.
 */
const withXDefault = (languages: Readonly<Record<string, string>>) =>
  languages["x-default"] || !languages["en-US"]
    ? languages
    : { ...languages, "x-default": languages["en-US"] };

/**
 * XML sitemap, generated from the route registry.
 *
 * Only routes that are BUILT and INDEXABLE appear. Pages linked from the
 * navigation but not yet shipped are deliberately excluded: a visitor finding a
 * 404 is a bug, but submitting one to Google is a crawl-budget and trust
 * problem. `data/routes.ts` is the single place that decides.
 *
 * `lastModified` is set only where a real date exists (articles, tutorials);
 * registry pages carry none rather than a fake build-time stamp.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // NO lastModified on pages. It used to be `new Date()` — build time — which
  // told Google every page changed on every deploy. Google learns to ignore a
  // sitemap whose lastmod is not trustworthy, and that would cost the articles
  // below, whose dates ARE real. An absent lastmod is honest; a fake one is not.
  // Pages published in both languages (i18n/paths.ts) that the registry does
  // not already pair: the English entry gains the hreflang set and a Spanish
  // twin is added beside it.
  const withSpanish = sitemapRoutes().flatMap((route) =>
    ES_PATHS.has(route.path) && !route.languages
      ? [
          { ...route, languages: LANG(route.path) },
          { ...route, path: esPath(route.path), languages: LANG(route.path) },
        ]
      : [route],
  );
  const pages = withSpanish.map((route) => ({
    url: canonical(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.languages
      ? {
          alternates: {
            languages: Object.fromEntries(
              Object.entries(withXDefault(route.languages)).map(([lang, path]) => [lang, canonical(path)]),
            ),
          },
        }
      : {}),
  }));

  // Articles are not in the registry — they are content, enumerated from
  // data/articles, and their lastModified is the real publication date rather
  // than build time because that date is known and does not change on redeploy.
  const posts = articles.map((article) => ({
    url: canonical(`/blog/${article.slug}`),
    lastModified: new Date(`${article.updated ?? article.published}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  // Category archives (/blog/category/<slug>), linked from the blog index.
  const categories = articleCategories.map((c) => ({
    url: canonical(`/blog/category/${categorySlug(c)}`),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  // Tutorials, likewise content rather than registry entries. Each carries its
  // real first-published date (data/tutorials, from the repo history), so that
  // is the lastModified — never build time.
  const guides = tutorials.map((t) => ({
    url: canonical(tutorialPath(t)),
    lastModified: new Date(`${t.published}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  // The blog's author page (see lib/seo.ts AUTHOR_PERSON). Content, not a
  // registry route, so it is listed here beside the posts it signs.
  const authors = [{ url: canonical(AUTHOR_PERSON.path), changeFrequency: "monthly" as const, priority: 0.4 }];

  return [...pages, ...categories, ...authors, ...posts, ...guides];
}
