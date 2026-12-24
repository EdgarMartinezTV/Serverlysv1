import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/not-found-content";
import { setLocale, tr } from "@/i18n/rsc";

/**
 * notFound() inside a Spanish route (e.g. an unknown /es/website-design/<industry>).
 * Renders inside app/es/layout.tsx (Spanish chrome, <html lang="es-US">).
 * `noindex` so soft-404s never enter the index.
 */
export const metadata: Metadata = {
  title: tr("Page not found", "es"),
  robots: { index: false, follow: true },
};

export default function NotFound() {
  setLocale("es");
  return <NotFoundContent />;
}
