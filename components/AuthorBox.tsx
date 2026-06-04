type AuthorBoxProps = {
  author?: string;
  reviewedBy?: string;
};

export function AuthorBox({ author, reviewedBy }: AuthorBoxProps) {
  if (!author && !reviewedBy) {
    return null;
  }

  return (
    <section className="author-grid" aria-label="Article contributors">
      {author ? (
        <div className="author-box">
          <p className="eyebrow">Written by</p>
          <h2>{author}</h2>
          <p>
            Articles are prepared with a plain-language editorial process and
            checked against reputable public health sources before publication.
          </p>
        </div>
      ) : null}
      {reviewedBy ? (
        <div className="author-box">
          <p className="eyebrow">Reviewed by</p>
          <h2>{reviewedBy}</h2>
          <p>
            Review notes focus on medical accuracy, clarity, and whether the
            article gives readers appropriate next steps.
          </p>
        </div>
      ) : null}
    </section>
  );
}
