import type { FAQItem } from "@/lib/content";

type FAQProps = {
  items?: FAQItem[];
};

export function FAQ({ items = [] }: FAQProps) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="section-block" id="faq">
      <p className="eyebrow">Common questions</p>
      <h2>FAQ</h2>
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
