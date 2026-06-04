import type { Metadata } from "next";

import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact the editorial team with corrections, source suggestions, or site questions.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <main className="container page-shell policy-page">
      <p className="eyebrow">Contact</p>
      <h1>Contact the editorial team</h1>
      <p className="page-intro">
        Send corrections, source suggestions, accessibility feedback, or general
        questions to{" "}
        <a href={`mailto:${siteConfig.contactEmail}`}>
          {siteConfig.contactEmail}
        </a>
        .
      </p>

      <section>
        <h2>Medical questions</h2>
        <p>
          We cannot answer personal medical questions, review symptoms, or
          recommend treatments. If you need urgent help, contact local emergency
          services or a qualified health professional.
        </p>
      </section>

      <section>
        <h2>Corrections</h2>
        <p>
          Please include the article URL, the sentence or section you are
          concerned about, and a reputable source that supports the correction.
        </p>
      </section>

      <section>
        <h2>Advertising and privacy</h2>
        <p>
          For questions about advertising placements, privacy, or data handling,
          include a short description of the issue and the device or browser you
          used.
        </p>
      </section>
    </main>
  );
}
