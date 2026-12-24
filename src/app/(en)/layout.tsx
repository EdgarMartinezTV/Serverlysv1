import { SiteChrome } from "@/components/layout/site-chrome";
import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/root-document";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/**
 * English pages: a ROOT layout (there is no app/layout.tsx — see
 * components/layout/root-document.tsx) rendering <html lang="en"> and the site
 * chrome in English (the default — no locale is set).
 */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="en">
      <SiteChrome>{children}</SiteChrome>
    </RootDocument>
  );
}
