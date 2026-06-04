import type { Metadata } from "next";

import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Learn about the editorial standards, review process, and purpose behind Clarity Health Library.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <main className="container page-shell policy-page">
      <p className="eyebrow">About</p>
      <h1>Health information with context, sources, and limits</h1>
      <p className="page-intro">
        {siteConfig.name} publishes informational articles for readers who want
        practical explanations before discussing health decisions with a
        qualified professional.
      </p>

      <section>
        <h2>Editorial approach</h2>
        <p>
          We prioritize clear language, useful structure, and visible trust
          signals. Articles include publication dates, update dates, author and
          reviewer fields, references where appropriate, and a medical
          disclaimer.
        </p>
      </section>

      <section>
        <h2>Review standards</h2>
        <p>
          Review focuses on whether an article is understandable, avoids
          overpromising, cites reputable public health or clinical sources, and
          encourages readers to seek professional care for personal questions.
        </p>
      </section>

      <section>
        <h2>Independence</h2>
        <p>
          The site is designed for reader-first publishing. Advertising slots,
          when enabled, should not determine article conclusions or interfere
          with access to the content.
        </p>
      </section>
    </main>
  );
}
