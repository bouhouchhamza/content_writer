import type { ReferenceItem } from "@/lib/content";

type ReferencesProps = {
  items?: ReferenceItem[];
};

export function References({ items = [] }: ReferencesProps) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="section-block" id="references">
      <p className="eyebrow">Sources</p>
      <h2>References</h2>
      <ol className="reference-list">
        {items.map((item, index) => {
          if (typeof item === "string") {
            return <li key={`${item}-${index}`}>{item}</li>;
          }

          return (
            <li key={`${item.title}-${index}`}>
              {item.url ? (
                <a href={item.url} rel="noreferrer" target="_blank">
                  {item.title}
                </a>
              ) : (
                item.title
              )}
              {item.source ? <span> {item.source}</span> : null}
              {item.accessed ? <small> Accessed {item.accessed}</small> : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
