import type { ReactNode } from "react";

type DisclaimerProps = {
  children?: ReactNode;
  title?: string;
};

export function Disclaimer({
  children,
  title = "Medical disclaimer"
}: DisclaimerProps) {
  return (
    <section className="disclaimer-box" aria-label={title}>
      <h2>{title}</h2>
      <p>
        {children ||
          "This article is for general informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always talk with a qualified clinician about symptoms, medicines, diet changes, or care decisions."}
      </p>
    </section>
  );
}
