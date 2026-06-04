import type { Metadata } from "next";

import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for Clarity Health Library, including analytics, ads, cookies, and contact information.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  return (
    <main className="container page-shell policy-page">
      <p className="eyebrow">Privacy policy</p>
      <h1>Privacy Policy</h1>
      <p className="page-intro">Last updated: May 15, 2026</p>

      <section>
        <h2>Information we collect</h2>
        <p>
          We may collect limited information that visitors choose to send us,
          such as an email address in a correction request. Server logs may also
          include technical information such as IP address, browser type, device
          type, pages visited, and timestamps.
        </p>
      </section>

      <section>
        <h2>Cookies and advertising</h2>
        <p>
          This site is structured to support privacy-conscious advertising. If
          Google AdSense or another ad provider is enabled, that provider may use
          cookies or similar technologies according to its own policies and
          consent requirements.
        </p>
      </section>

      <section>
        <h2>Analytics</h2>
        <p>
          We may use privacy-friendly analytics to understand aggregate traffic
          patterns. We do not sell personal medical information, and visitors
          should not send personal health details through general contact email.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Privacy questions can be sent to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </section>
    </main>
  );
}
