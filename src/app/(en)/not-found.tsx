import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/not-found-content";

/**
 * notFound() inside an English route. Renders inside app/(en)/layout.tsx,
 * which already supplies the chrome. Unmatched URLs use app/global-not-found.tsx.
 * `noindex` so soft-404s never enter the index.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent />;
}
