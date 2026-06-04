import type { Metadata } from "next";

import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Medical Disclaimer",
  description:
    "Read the medical disclaimer for informational health content on Clarity Health Library.",
  path: "/disclaimer"
});

export default function DisclaimerPage() {
  return (
    <main className="container page-shell policy-page">
      <p className="eyebrow">Medical disclaimer</p>
      <h1>Information only, not medical advice</h1>
      <p className="page-intro">
        Content on {siteConfig.name} is provided for general informational and
        educational purposes. It is not a substitute for medical advice,
        diagnosis, treatment, or emergency care.
      </p>

      <section>
        <h2>Talk with a qualified professional</h2>
        <p>
          Always seek the advice of a physician, pharmacist, registered
          dietitian, or another qualified health professional with questions
          about a medical condition, medication, diet, or treatment plan.
        </p>
      </section>

      <section>
        <h2>Emergency symptoms</h2>
        <p>
          If you think you may have a medical emergency, call emergency services
          immediately. Do not delay care because of something you read on this
          website.
        </p>
      </section>

      <section>
        <h2>No clinician-patient relationship</h2>
        <p>
          Reading this website or contacting us does not create a
          clinician-patient relationship.
        </p>
      </section>
    </main>
  );
}
