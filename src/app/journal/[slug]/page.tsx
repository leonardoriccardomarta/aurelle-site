import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMO_STORE_PASSWORD, site } from "@/config/site";
import { getJournalArticle, journalArticles } from "@/lib/journal";
import { getJournalArticleJsonLd } from "@/lib/jsonld";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      authors: [site.name],
    },
  };
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();

  const articleJsonLd = getJournalArticleJsonLd(article);
  const related = journalArticles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd }} />

      <div className="border-b border-line bg-surface/60">
        <div className="page-width flex flex-wrap items-center justify-between gap-4 py-3 text-xs">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[0.75rem] text-muted">
            <Link href="/" className="hover:text-foreground">
              {site.name}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/journal" className="hover:text-foreground">
              Journal
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-foreground">{article.category}</span>
          </nav>

          <Link href="/themes/mirel#live-demo" className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted hover:text-foreground">
            Mirel Live Demo ({DEMO_STORE_PASSWORD}) &rarr;
          </Link>
        </div>
      </div>

      <article className="page-width pb-[var(--section)]">
        <header className="border-b border-foreground pb-10 pt-10 md:pb-14 md:pt-14">
          <p className="eyebrow">
            {article.category} &middot; {article.publishedLabel} &middot; {article.readingTime}
          </p>
          <h1 className="mt-4 max-w-[22ch] text-[clamp(2.125rem,1.25rem+3.2vw,3.75rem)] leading-[1.08]">
            {article.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{article.description}</p>
        </header>

        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14">
          {/* Key Takeaways Anchor (GEO/LLM & fast human scan) */}
          <aside className="lg:col-span-4">
            <div className="sticky top-8 rounded-[4px] border border-line bg-surface p-6">
              <p className="eyebrow">Key Takeaways</p>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-foreground">
                {article.takeaways.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line pt-5">
                <p className="eyebrow">Built by {site.name}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Explore Mirel v{site.version} (€{site.pricing.license}) or request custom Shopify development on any
                  theme.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link href="/themes/mirel" className="btn w-full">
                    Explore Mirel Theme
                  </Link>
                  <Link href="/services#quote" className="btn btn--quiet w-full">
                    Request Custom Quote
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Editorial Prose */}
          <div className="min-w-0 space-y-12 lg:col-span-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="docs-prose max-w-none">
                <h2 className="text-[clamp(1.5rem,1.2rem+1.1vw,2rem)] leading-snug">{section.heading}</h2>

                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[1rem] leading-[1.78] text-muted">
                    {paragraph}
                  </p>
                ))}

                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="text-[0.9375rem] text-foreground">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.table ? (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, cellIdx) => (
                              <td key={`${row[0]}-${cellIdx}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}

            {/* Related Guides */}
            <section className="border-t border-line pt-10" aria-labelledby="more-guides-title">
              <p className="eyebrow">Continue reading</p>
              <h2 id="more-guides-title" className="mt-2 text-2xl">
                More from the Aurelle Studio Journal
              </h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {related.map((item) => (
                  <li key={item.slug} className="py-5">
                    <p className="eyebrow">
                      {item.category} &middot; {item.readingTime}
                    </p>
                    <Link
                      href={`/journal/${item.slug}`}
                      className="mt-1.5 block font-heading text-xl leading-snug text-foreground transition-colors hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
