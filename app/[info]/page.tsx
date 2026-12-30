import { pageMeta } from "../site";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";
import { About } from "./about";
import { IngredientGuide } from "./guide";
import { questions } from "../questions";
import { Instructions, Labels } from "../shared";
import { ContactForm } from "../contact-form";
import "../editorial.css";

const names: Record<string, string> = {
  "how-strips-work": "How strips work",
  about: "Our story",
  ingredients: "Ingredient guide",
  faq: "FAQ",
  contact: "Contact",
  privacy: "Privacy",
  terms: "Terms",
};
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(names).map((info) => ({ info }));
type Props = { params: Promise<{ info: string }> };
export async function generateMetadata({ params }: Props) {
  const { info } = await params;
  const descriptions: Record<string, string> = {
    "how-strips-work":
      "Follow one Icovin strip from its individual sachet to the moment it dissolves on your tongue.",
    ingredients:
      "Look up the ingredients listed on Icovin boxes, see which formulas include them and find independent reading.",
    about:
      "Why Icovin makes individually sealed supplement strips for everyday routines in India.",
    faq: "Questions about Icovin ingredients, box counts, labels and product enquiries.",
    contact:
      "Prepare and copy an enquiry about a strip or a partnership with Icovin.",
    terms: "Draft terms for using the Icovin product preview.",
    privacy: "How the Icovin preview handles browsing and enquiry drafts.",
  };
  return pageMeta("/" + info + "/", names[info], descriptions[info]);
}
const legal = {
  privacy: [
    [
      "About this preview",
      "This site serves its artwork and fonts locally. It uses no analytics, advertising cookies or tracking pixels.",
    ],
    [
      "Enquiry drafts",
      "The enquiry form keeps your draft on the open page. Nothing is submitted or saved to a database. Your browser might remember form entries through autofill. Please leave out personal health information.",
    ],
    [
      "Before launch",
      "Operator contact information, hosting logs, retention, data processors and procedures for privacy requests still need review.",
    ],
  ],
  terms: [
    [
      "Preview use",
      "The designs illustrate an oral film range. Product descriptions and concept artwork may change.",
    ],
    [
      "Product information",
      "Information here is incomplete. It cannot guide personal use or replace a final label or professional advice.",
    ],
    [
      "Before launch",
      "The operator’s details, contact channel and dispute process remain to be confirmed.",
    ],
  ],
};

function Format() {
  return (
    <>
      <section className="intro narrative format">
        <div className="wrap">
          <div className="narrativeWords">
            <h1>How strips work</h1>
            <p>
              An oral thin film is a small sheet that dissolves on your tongue.
              Follow a single strip from the moment you take it out of its
              sachet.
            </p>
            <a href="#how" className="btn">
              See the steps <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
          <figure>
            <img
              src="/images/step2.webp"
              width={1050}
              height={1312}
              alt="The edge of an oral film dissolving into fine flecks"
              fetchPriority="high"
            />
          </figure>
          <small>Concept render</small>
        </div>
      </section>
      <Instructions />
      <Labels />
    </>
  );
}
function Questions() {
  return (
    <section className="reading folio questions">
      <div className="wrap">
        <div className="folioLead">
          <h1>
            Questions <br />
            <span>&amp;</span> answers
          </h1>
        </div>
        <div className="answerList">
          {questions.map(({ id, question, answer, link }) => (
            <details id={id} key={id}>
              <summary>
                {question}
                <ChevronDown aria-hidden="true" />
              </summary>
              <div>
                <p>{answer}</p>
                {link && (
                  <a className="folioLink" href={link[0]}>
                    {link[1]} <ArrowUpRight />
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
function Policy({ info }: { info: keyof typeof legal }) {
  const other = info === "privacy" ? "terms" : "privacy";
  return (
    <article className="reading folio policy">
      <div className="wrap">
        <div className="folioLead">
          <h1>{names[info]}</h1>
          <p>Draft · Requires legal review</p>
          <a className="folioLink" href={"/" + other + "/"}>
            Read the {names[other].toLowerCase()} draft <ArrowRight />
          </a>
        </div>
        <div className="policyBody">
          {legal[info].map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
export default async function Info({ params }: Props) {
  const { info } = await params;
  switch (info) {
    case "how-strips-work":
      return <Format />;
    case "about":
      return <About />;
    case "ingredients":
      return <IngredientGuide />;
    case "faq":
      return <Questions />;
    case "privacy":
    case "terms":
      return <Policy info={info} />;
    case "contact":
      return <ContactForm />;
    default:
      notFound();
  }
}
