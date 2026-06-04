import Link from "next/link";

import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";
import { getCategories, getLatestArticles } from "@/lib/content";
import { createWebsiteSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/seo";

export default async function HomePage() {
  const [categories, latestArticles] = await Promise.all([
    getCategories(),
    getLatestArticles(6)
  ]);

  return (
    <>
      <JsonLd data={createWebsiteSchema()} />
      <main>
        <section className="hero">
          <img
            src={siteConfig.defaultCoverImage}
            alt=""
            aria-hidden="true"
            className="hero-image"
          />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <p className="eyebrow">Reviewed informational health guides</p>
            <h1>{siteConfig.name}</h1>
            <p>
              Practical articles for readers who want clear explanations,
              visible sources, and sensible next steps before talking with a
              qualified clinician.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#latest">
                Read latest articles
              </Link>
              <Link className="button button-secondary" href="/about">
                Editorial standards
              </Link>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-heading">
            <p className="eyebrow">Topics</p>
            <h2>Browse categories</h2>
            <p>
              Each category is organized around practical questions, careful
              wording, and room for references from reputable health sources.
            </p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                className="category-card"
                key={category.slug}
                href={`/${category.slug}`}
              >
                <span>{category.name}</span>
                <p>{category.description}</p>
                <small>
                  {category.count} article{category.count === 1 ? "" : "s"}
                </small>
              </Link>
            ))}
          </div>
        </section>

        <section className="section section-tinted" id="latest">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Recently published</p>
              <h2>Latest articles</h2>
              <p>
                New and updated articles are generated into MDX files, reviewed,
                and published as clean static pages.
              </p>
            </div>
            <div className="article-grid">
              {latestArticles.map((article) => (
                <ArticleCard key={article.url} article={article} />
              ))}
            </div>
          </div>
        </section>

        <section className="section container trust-section">
          <div>
            <p className="eyebrow">Trust signals</p>
            <h2>Built for careful health publishing</h2>
            <p>
              The layout gives every article clear authorship, review notes,
              update dates, related reading, references, FAQ schema, and a
              medical disclaimer. Ads are reserved for quiet placements that do
              not interrupt the article.
            </p>
          </div>
          <div className="trust-list">
            <div>
              <strong>Editorial review</strong>
              <span>Author and reviewer fields are visible on article pages.</span>
            </div>
            <div>
              <strong>Reader-first UX</strong>
              <span>Readable typography, table of contents, and mobile layout.</span>
            </div>
            <div>
              <strong>Policy-ready</strong>
              <span>Privacy, terms, disclaimer, and contact pages are included.</span>
            </div>
          </div>
        </section>

        <section className="container homepage-disclaimer">
          <strong>Important:</strong> Content on this site is informational and
          cannot replace care from a licensed health professional.
        </section>
      </main>
    </>
  );
}
