import type { Metadata } from "next";

import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms",
  description:
    "Terms of use for Clarity Health Library, including permitted use, disclaimers, and content limits.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <main className="container page-shell policy-page">
      <p className="eyebrow">Terms</p>
      <h1>Terms of Use</h1>
      <p className="page-intro">Last updated: May 15, 2026</p>

      <section>
        <h2>Use of this website</h2>
        <p>
          You may use {siteConfig.name} for personal, informational purposes.
          You may not use the website in a way that interferes with its
          operation, attempts unauthorized access, or violates applicable law.
        </p>
      </section>

      <section>
        <h2>Content limits</h2>
        <p>
          Articles are informational and may not reflect every clinical detail
          or the latest guidance for your location. Always confirm decisions
          with qualified professionals and current official sources.
        </p>
      </section>

      <section>
        <h2>External links</h2>
        <p>
          Some articles link to external sources. We are not responsible for the
          content, privacy practices, or availability of external websites.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          We may update these terms as the site evolves. Continued use of the
          website means you accept the current version.
        </p>
      </section>
    </main>
  );
}
