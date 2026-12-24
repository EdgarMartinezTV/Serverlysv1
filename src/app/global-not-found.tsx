import type { Metadata } from "next";
import { company } from "@/data/company";
import { SiteChrome } from "@/components/layout/site-chrome";
import { NotFoundContent } from "@/components/layout/not-found-content";
import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/root-document";

/**
 * 404 for URLs that match no route at all (experimental.globalNotFound in
 * next.config.ts). Required since 2026-12-24: the site has multiple root
 * layouts ((en), es, (funnel)) and no app/layout.tsx, so there is no single
 * layout to compose an app-wide not-found.tsx from. It bypasses every layout,
 * so it renders the full document itself — the same shell and English chrome
 * the old app/not-found.tsx rendered inside the old root layout.
 *
 * notFound() calls inside a route still use the not-found.tsx of their root
 * layout: app/(en)/not-found.tsx and app/es/not-found.tsx.
 *
 * `noindex` so soft-404s never enter the index. No parent layout, so the title
 * template is applied by hand.
 */
export const metadata: Metadata = {
  ...rootMetadata,
  title: `Page not found | ${company.name}`,
  robots: { index: false, follow: true },
};
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <SiteChrome>
        <NotFoundContent />
      </SiteChrome>
    </RootDocument>
  );
}
