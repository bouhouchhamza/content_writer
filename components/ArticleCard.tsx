import Link from "next/link";

import type { Article } from "@/lib/content";
import { formatDate } from "@/lib/mdx";

type ArticleCardProps = {
  article: Article;
  compact?: boolean;
};

export function ArticleCard({ article, compact = false }: ArticleCardProps) {
  return (
    <article className={compact ? "article-card article-card-compact" : "article-card"}>
      <Link className="article-card-image" href={article.url}>
        <img src={article.coverImage} alt="" loading="lazy" />
      </Link>
      <div className="article-card-body">
        <p className="eyebrow">{article.categoryName}</p>
        <h3>
          <Link href={article.url}>{article.title}</Link>
        </h3>
        {!compact ? <p>{article.description}</p> : null}
        <div className="article-card-meta">
          <time dateTime={article.updatedAt || article.date}>
            {formatDate(article.updatedAt || article.date)}
          </time>
          <span>{article.readingMinutes} min read</span>
        </div>
      </div>
    </article>
  );
}
