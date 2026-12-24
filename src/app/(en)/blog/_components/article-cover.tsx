import Image from "next/image";
import { COVERS } from "@/data/articles/covers";
import { cn } from "@/lib/utils";
import { ArticleThumb } from "./article-thumb";

/**
 * An article's cover: its real photo (public/blog/covers), or the coded
 * category thumbnail if it has none yet.
 *
 * `alt` defaults to "" for cards, where the cover sits inside a link that
 * already contains the title text (a second announcement would be noise).
 * The post hero passes the article title: there the cover is a standalone
 * image (and the LCP element), so it gets a real text alternative.
 */
export function ArticleCover({
  slug,
  category,
  className,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
  priority = false,
  size,
  alt = "",
}: {
  slug: string;
  category: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  size?: "md" | "lg";
  alt?: string;
}) {
  if (!COVERS.has(slug)) return <ArticleThumb category={category} size={size} className={className} />;
  return (
    <div className={cn("relative overflow-hidden rounded-xl bg-canvas-inset", className)}>
      <Image
        src={`/blog/covers/${slug}.webp`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
