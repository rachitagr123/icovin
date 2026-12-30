import { ArrowUpRight } from "lucide-react";

// Add only approved public facts to the company record.
const company: {
  founding?: string;
  people?: { name: string; role: string }[];
  manufacturing?: string;
} = {};

export function CompanyRecord() {
  return (
    <section className="wrap companyRecord" aria-labelledby="people">
      <div className="letterClose">
        <h2 id="people">
          What we’re <em>working towards.</em>
        </h2>
        <p>
          We want picking a supplement to feel as straightforward as carrying
          one. That means explaining a name like methylcobalamin in the words
          we’d use at the kitchen table.
        </p>
        <p>
          Our ingredient guide is a start. We’ve linked every entry to its
          source so you can follow the same trail we did.
        </p>
      </div>
      <div className="guideInvitation">
        <a className="letterLink" href="/ingredients/">
          Read the ingredient guide{" "}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <a className="letterLink" href="/products/#label">
          Check the box labels <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <details>
          <summary>Who makes the strips?</summary>
          {company.founding && <p>{company.founding}</p>}
          {company.people?.map((person) => (
            <p key={person.name}>
              {person.name} · {person.role}
            </p>
          ))}
          <p>
            {company.manufacturing ||
              "Icovin is the brand on the box. We’re awaiting confirmation of the manufacturer, production site and licence details."}
          </p>
        </details>
      </div>
    </section>
  );
}
