import Link from "next/link";

import { getCategories } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

export async function Footer() {
  const categories = await getCategories();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" href="/">
            <span aria-hidden="true">+</span>
            {siteConfig.name}
          </Link>
          <p>
            Clear health information with visible authorship, review notes,
            references, and practical disclaimers.
          </p>
        </div>
        <nav aria-label="Footer categories">
          <h2>Categories</h2>
          {categories.map((category) => (
            <Link key={category.slug} href={`/${category.slug}`}>
              {category.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Footer site links">
          <h2>Site</h2>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>
          Copyright {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </span>
        <span>Information only. No personal medical advice.</span>
      </div>
    </footer>
  );
}
