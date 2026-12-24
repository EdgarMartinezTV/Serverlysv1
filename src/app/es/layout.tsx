import { SiteChrome } from "@/components/layout/site-chrome";
import { RootDocument, rootMetadata, rootViewport } from "@/components/layout/root-document";
import { SpanishProvider } from "@/i18n/es-provider";
import { setLocale } from "@/i18n/rsc";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/**
 * Spanish pages (/es/...). Same chrome as English, rendered in Spanish:
 * setLocale("es") switches t() in Server Components, SpanishProvider in browser
 * components. Every /es page must ALSO call setLocale("es") — layouts and pages
 * render independently, so neither can rely on the other having run first.
 *
 * lang: this is a ROOT layout (there is no app/layout.tsx since 2026-12-24 —
 * see components/layout/root-document.tsx), so the server HTML itself says
 * <html lang="es-US">, matching the "es-US" hreflang in lib/seo.ts. The old
 * inline script + lang wrapper that patched lang="en" are gone.
 */
export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  setLocale("es");
  return (
    <RootDocument lang="es-US">
      <SpanishProvider>
        <SiteChrome>{children}</SiteChrome>
      </SpanishProvider>
    </RootDocument>
  );
}
