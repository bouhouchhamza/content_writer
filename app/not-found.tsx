import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container page-shell">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>
        The page may have moved, or the article has not been published yet.
      </p>
      <Link className="button button-primary" href="/">
        Return home
      </Link>
    </main>
  );
}
