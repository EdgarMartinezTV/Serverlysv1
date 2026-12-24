import Image from "next/image";
import Link from "next/link";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { articles } from "@/data/articles";
import { tutorials } from "@/data/tutorials";
import { AUTHOR_PERSON, pageMetadata, personGraph } from "@/lib/seo";
import { PostCard, listDate } from "../../blog/_components/blog-ui";
import { StoryList } from "../../blog/_components/story-list";

/**
 * Author page for the blog and tutorial byline (E-E-A-T).
 *
 * FACTS: only what the site already states — Edgar Martinez founded and runs
 * Serverlys, which provides hosting, domains, web design and AI tools for
 * small businesses. No years of experience, credentials, education or
 * locations: none are on record, and inventing them is worse than omitting.
 * English only (the blog has no Spanish twin).
 */

const PATH = AUTHOR_PERSON.path;
const BIO =
  "Edgar Martinez is the founder of Serverlys and runs the company, which provides hosting, domains, web design and AI tools for small businesses.";

export const metadata = pageMetadata({
  title: `${AUTHOR_PERSON.name}, ${AUTHOR_PERSON.jobTitle}`,
  description: `${BIO} He writes the Serverlys blog and tutorials.`,
  path: PATH,
});

export default function EdgarMartinezPage() {
  const latest = articles.slice(0, 3);

  return (
    <>
      <JsonLd data={personGraph(BIO)} />

      <section aria-labelledby="author-title" className="bg-canvas">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-line">
              <Image src="/brand/logo-square.png" alt="" fill sizes="80px" className="object-contain p-2" />
            </span>
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-fg-muted">Author</p>
              <h1
                id="author-title"
                className="mt-1 font-display text-[40px] font-normal tracking-[-0.02em] text-fg sm:text-[52px]"
              >
                {AUTHOR_PERSON.name}
              </h1>
              <p className="mt-1 text-body-lg text-fg-secondary">{AUTHOR_PERSON.jobTitle}</p>
            </div>
          </div>
          <p className="mt-8 max-w-[70ch] text-body text-fg">{BIO}</p>
          <p className="mt-4 max-w-[70ch] text-body text-fg-secondary">
            He writes the <Link href="/blog" className="text-primary hover:text-primary-hover">Serverlys blog</Link>{" "}
            and the step-by-step{" "}
            <Link href="/tutorials" className="text-primary hover:text-primary-hover">tutorials</Link> —{" "}
            {articles.length} articles and {tutorials.length} tutorials so far. Learn more{" "}
            <Link href="/about" className="text-primary hover:text-primary-hover">about Serverlys</Link>.
          </p>
          <p className="mt-6">
            <a
              href={AUTHOR_PERSON.linkedin}
              rel="me noopener"
              target="_blank"
              className="inline-flex min-h-11 items-center rounded-full bg-canvas-secondary px-5 text-small font-semibold text-fg ring-1 ring-line hover:text-primary"
            >
              {AUTHOR_PERSON.name} on LinkedIn
            </a>
          </p>

          <h2 className="mt-16 font-display text-[28px] font-normal tracking-[-0.02em] text-fg sm:text-[34px]">
            Latest articles
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug}>
                <PostCard article={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="author-all" className="bg-canvas-secondary">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <h2 id="author-all" className="font-display text-[34px] font-normal tracking-[-0.02em] text-fg">
            All articles by {AUTHOR_PERSON.name}
          </h2>
          <StoryList
            stories={articles.map((a) => ({
              slug: a.slug,
              title: a.title,
              description: a.description,
              category: a.category,
              date: listDate(a.published),
              author: AUTHOR_PERSON.name,
            }))}
          />
        </div>
      </section>

      <FinalCta />
      <PageBreadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: AUTHOR_PERSON.name, path: PATH },
        ]}
      />
    </>
  );
}
