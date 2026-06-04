import Link from "next/link";

import { getCategories } from "@/lib/content";
import { siteConfig } from "@/lib/seo";

export async function Header() {
  const categories = await getCategories();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/">
          <span aria-hidden="true">+</span>
          {siteConfig.name}
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {categories.slice(0, 4).map((category) => (
            <Link key={category.slug} href={`/${category.slug}`}>
              {category.name}
            </Link>
          ))}
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
