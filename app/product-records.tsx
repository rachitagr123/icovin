// Approved public records only. Include the batch identifier in test report titles.
const categories = [
  "Full label",
  "Certifications",
  "Ingredient sourcing",
  "Batch testing",
] as const;
type DocumentLink = { title: string; href: string };
const records: Record<
  string,
  Partial<Record<(typeof categories)[number], DocumentLink[]>>
> = {};

export function ProductRecords({ product }: { product: string }) {
  const documents = records[product];
  return (
    <div className="packRecords">
      <strong>Product documents</strong>
      {documents ? (
        <dl>
          {categories.map((category) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>
                {documents[category]?.length
                  ? documents[category].map(({ title, href }) => (
                      <a key={href} href={href}>
                        {title} ↗
                      </a>
                    ))
                  : "Awaiting verification"}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>
          Only the box front is available. The full label, certifications,
          ingredient sourcing and batch test results are awaiting verification.
        </p>
      )}
    </div>
  );
}
