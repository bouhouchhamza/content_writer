import type { Article } from "@/lib/content";

import { ArticleCard } from "./ArticleCard";

type RelatedPostsProps = {
  posts?: Article[];
};

export function RelatedPosts({ posts = [] }: RelatedPostsProps) {
  if (!posts.length) {
    return null;
  }

  return (
    <section className="section-block">
      <p className="eyebrow">Continue reading</p>
      <h2>Related posts</h2>
      <div className="related-grid">
        {posts.map((post) => (
          <ArticleCard key={post.url} article={post} compact />
        ))}
      </div>
    </section>
  );
}
